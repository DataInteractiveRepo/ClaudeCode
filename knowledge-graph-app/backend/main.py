import csv
import io
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

from claude_extractor import extract_from_text
from extractors import extract_file
from graph_store import (
    add_dataset,
    add_edges,
    add_mapping_edges,
    add_nodes,
    delete_dataset,
    get_datasets,
    get_graph_data,
    get_node,
    init_db,
)

app = FastAPI(title="Knowledge Graph API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()


@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    content = await file.read()
    filename = file.filename or "upload"

    try:
        extracted = extract_file(filename, content)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    results = []

    if extracted["type"] in ("excel", "csv"):
        sheets: dict[str, str] = extracted["sheets"]
        for sheet_name, sheet_text in sheets.items():
            dataset_name = (
                f"{Path(filename).stem} — {sheet_name}"
                if len(sheets) > 1
                else Path(filename).stem
            )
            dataset_id = add_dataset(
                name=dataset_name,
                file_type=extracted["type"],
                content_preview=sheet_text,
            )
            graph = extract_from_text(sheet_text, f"Source: {dataset_name}")
            label_map = add_nodes(graph.get("entities", []), dataset_id)
            add_edges(graph.get("relationships", []), dataset_id, label_map)
            results.append(
                {
                    "dataset_id": dataset_id,
                    "dataset_name": dataset_name,
                    "nodes": len(graph.get("entities", [])),
                    "edges": len(graph.get("relationships", [])),
                }
            )
    else:
        text: str = extracted["content"]
        dataset_name = Path(filename).stem
        dataset_id = add_dataset(
            name=dataset_name,
            file_type=extracted["type"],
            content_preview=text,
        )
        graph = extract_from_text(text, f"Source: {dataset_name}")
        label_map = add_nodes(graph.get("entities", []), dataset_id)
        add_edges(graph.get("relationships", []), dataset_id, label_map)
        results.append(
            {
                "dataset_id": dataset_id,
                "dataset_name": dataset_name,
                "nodes": len(graph.get("entities", [])),
                "edges": len(graph.get("relationships", [])),
            }
        )

    return {"success": True, "datasets": results}


@app.post("/upload-mapping")
async def upload_mapping(file: UploadFile = File(...)):
    content = await file.read()
    text = content.decode("utf-8", errors="replace")
    reader = csv.DictReader(io.StringIO(text))
    fieldnames = reader.fieldnames or []

    # Normalise column names — support source_entity/entity1 and target_entity/entity2
    def pick(row: dict, *keys: str) -> str:
        for k in keys:
            if k in row and row[k].strip():
                return row[k].strip()
        return ""

    mappings = []
    for row in reader:
        src = pick(row, "source_entity", "entity1", "source", "from")
        tgt = pick(row, "target_entity", "entity2", "target", "to")
        if src and tgt:
            mappings.append(
                {
                    "source_entity": src,
                    "target_entity": tgt,
                    "source_dataset": pick(row, "source_dataset", "dataset1"),
                    "target_dataset": pick(row, "target_dataset", "dataset2"),
                }
            )

    applied = add_mapping_edges(mappings)
    return {
        "success": True,
        "mappings_attempted": len(mappings),
        "mappings_applied": applied,
    }


@app.get("/graph")
async def get_graph():
    return get_graph_data()


@app.get("/datasets")
async def list_datasets():
    return get_datasets()


@app.get("/node/{node_id}")
async def node_detail(node_id: str):
    node = get_node(node_id)
    if not node:
        raise HTTPException(status_code=404, detail="Node not found")
    return node


@app.delete("/datasets/{dataset_id}")
async def remove_dataset(dataset_id: str):
    delete_dataset(dataset_id)
    return {"success": True}


@app.get("/health")
async def health():
    return {"status": "ok"}
