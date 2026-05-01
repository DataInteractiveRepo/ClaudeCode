import sqlite3
import uuid
from contextlib import contextmanager
from typing import Optional

DB_PATH = "knowledge_graph.db"


def init_db():
    with get_conn() as conn:
        conn.executescript("""
            CREATE TABLE IF NOT EXISTS datasets (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                file_type TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                content_preview TEXT
            );

            CREATE TABLE IF NOT EXISTS nodes (
                id TEXT PRIMARY KEY,
                label TEXT NOT NULL,
                type TEXT NOT NULL,
                dataset_id TEXT NOT NULL,
                source_text TEXT,
                description TEXT,
                UNIQUE(label, dataset_id)
            );

            CREATE TABLE IF NOT EXISTS edges (
                id TEXT PRIMARY KEY,
                source_id TEXT NOT NULL,
                target_id TEXT NOT NULL,
                label TEXT NOT NULL,
                dataset_id TEXT NOT NULL,
                is_mapping INTEGER DEFAULT 0,
                UNIQUE(source_id, target_id, label)
            );
        """)


@contextmanager
def get_conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def add_dataset(name: str, file_type: str, content_preview: str) -> str:
    dataset_id = str(uuid.uuid4())
    with get_conn() as conn:
        conn.execute(
            "INSERT INTO datasets (id, name, file_type, content_preview) VALUES (?, ?, ?, ?)",
            (dataset_id, name, file_type, content_preview[:500]),
        )
    return dataset_id


def add_nodes(nodes: list[dict], dataset_id: str) -> dict[str, str]:
    label_to_id: dict[str, str] = {}
    with get_conn() as conn:
        for node in nodes:
            label = node["label"].strip()
            if not label:
                continue
            existing = conn.execute(
                "SELECT id FROM nodes WHERE LOWER(label) = LOWER(?) AND dataset_id = ?",
                (label, dataset_id),
            ).fetchone()
            if existing:
                label_to_id[label] = existing["id"]
            else:
                node_id = str(uuid.uuid4())
                conn.execute(
                    "INSERT OR IGNORE INTO nodes (id, label, type, dataset_id, source_text, description) VALUES (?, ?, ?, ?, ?, ?)",
                    (
                        node_id,
                        label,
                        node.get("type", "Other"),
                        dataset_id,
                        node.get("source_text", "")[:400],
                        node.get("description", "")[:300],
                    ),
                )
                label_to_id[label] = node_id
    return label_to_id


def add_edges(edges: list[dict], dataset_id: str, label_to_id: dict[str, str]):
    with get_conn() as conn:
        for edge in edges:
            source_id = label_to_id.get(edge["source"])
            target_id = label_to_id.get(edge["target"])
            if not source_id or not target_id or source_id == target_id:
                continue
            edge_id = str(uuid.uuid4())
            conn.execute(
                "INSERT OR IGNORE INTO edges (id, source_id, target_id, label, dataset_id) VALUES (?, ?, ?, ?, ?)",
                (edge_id, source_id, target_id, edge.get("type", "related_to"), dataset_id),
            )


def add_mapping_edges(mappings: list[dict]) -> int:
    count = 0
    with get_conn() as conn:
        for m in mappings:
            source_label = (m.get("source_entity") or "").strip()
            target_label = (m.get("target_entity") or "").strip()
            if not source_label or not target_label:
                continue

            source_ds = (m.get("source_dataset") or "").strip() or None
            target_ds = (m.get("target_dataset") or "").strip() or None

            if source_ds:
                src = conn.execute(
                    "SELECT n.id FROM nodes n JOIN datasets d ON n.dataset_id = d.id "
                    "WHERE LOWER(n.label) = LOWER(?) AND LOWER(d.name) = LOWER(?)",
                    (source_label, source_ds),
                ).fetchone()
            else:
                src = conn.execute(
                    "SELECT id FROM nodes WHERE LOWER(label) = LOWER(?)", (source_label,)
                ).fetchone()

            if target_ds:
                tgt = conn.execute(
                    "SELECT n.id FROM nodes n JOIN datasets d ON n.dataset_id = d.id "
                    "WHERE LOWER(n.label) = LOWER(?) AND LOWER(d.name) = LOWER(?)",
                    (target_label, target_ds),
                ).fetchone()
            else:
                tgt = conn.execute(
                    "SELECT id FROM nodes WHERE LOWER(label) = LOWER(?)", (target_label,)
                ).fetchone()

            if src and tgt and src["id"] != tgt["id"]:
                edge_id = str(uuid.uuid4())
                conn.execute(
                    "INSERT OR IGNORE INTO edges (id, source_id, target_id, label, dataset_id, is_mapping) VALUES (?, ?, ?, ?, ?, 1)",
                    (edge_id, src["id"], tgt["id"], "mapped_to", "mapping"),
                )
                count += 1
    return count


def get_graph_data() -> dict:
    with get_conn() as conn:
        nodes = [dict(r) for r in conn.execute("SELECT * FROM nodes").fetchall()]
        edges = [dict(r) for r in conn.execute("SELECT * FROM edges").fetchall()]
        datasets = [dict(r) for r in conn.execute("SELECT * FROM datasets ORDER BY created_at DESC").fetchall()]
    return {"nodes": nodes, "edges": edges, "datasets": datasets}


def get_node(node_id: str) -> Optional[dict]:
    with get_conn() as conn:
        row = conn.execute("SELECT * FROM nodes WHERE id = ?", (node_id,)).fetchone()
        return dict(row) if row else None


def get_datasets() -> list[dict]:
    with get_conn() as conn:
        return [dict(r) for r in conn.execute("SELECT * FROM datasets ORDER BY created_at DESC").fetchall()]


def delete_dataset(dataset_id: str):
    with get_conn() as conn:
        conn.execute("DELETE FROM edges WHERE dataset_id = ?", (dataset_id,))
        conn.execute("DELETE FROM nodes WHERE dataset_id = ?", (dataset_id,))
        conn.execute("DELETE FROM datasets WHERE id = ?", (dataset_id,))
