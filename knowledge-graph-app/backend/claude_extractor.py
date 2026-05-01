import os
import anthropic

client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

EXTRACT_TOOL = {
    "name": "extract_knowledge",
    "description": "Extract entities and relationships from text to populate a knowledge graph.",
    "input_schema": {
        "type": "object",
        "properties": {
            "entities": {
                "type": "array",
                "description": "All named entities found in the text.",
                "items": {
                    "type": "object",
                    "properties": {
                        "label": {
                            "type": "string",
                            "description": "The canonical name/label for this entity.",
                        },
                        "type": {
                            "type": "string",
                            "enum": [
                                "Person",
                                "Organization",
                                "Location",
                                "Concept",
                                "Date",
                                "Product",
                                "Event",
                                "Technology",
                                "Document",
                                "Other",
                            ],
                        },
                        "description": {
                            "type": "string",
                            "description": "One-sentence description of the entity.",
                        },
                        "source_text": {
                            "type": "string",
                            "description": "Verbatim text snippet (max 200 chars) where this entity appears.",
                        },
                    },
                    "required": ["label", "type"],
                },
            },
            "relationships": {
                "type": "array",
                "description": "Relationships between entities.",
                "items": {
                    "type": "object",
                    "properties": {
                        "source": {
                            "type": "string",
                            "description": "Label of the source entity (must appear in entities list).",
                        },
                        "target": {
                            "type": "string",
                            "description": "Label of the target entity (must appear in entities list).",
                        },
                        "type": {
                            "type": "string",
                            "description": "Relationship verb/type, e.g. works_for, located_in, part_of, authored, related_to.",
                        },
                    },
                    "required": ["source", "target", "type"],
                },
            },
        },
        "required": ["entities", "relationships"],
    },
}

MAX_CHUNK = 14_000  # characters


def extract_from_text(text: str, context: str = "") -> dict:
    if len(text) <= MAX_CHUNK:
        return _call_claude(text, context)
    chunks = _chunk(text)
    return _merge(_call_claude(c, f"{context} (part {i+1}/{len(chunks)})") for i, c in enumerate(chunks))


def _call_claude(text: str, context: str) -> dict:
    system = (
        "You are a knowledge graph extraction engine. "
        "Extract every meaningful entity and relationship. "
        "Be thorough but precise — prefer fewer high-quality extractions over many vague ones."
    )
    user = f"""Extract all entities and relationships from the content below to build a knowledge graph.
{"Context: " + context if context else ""}

Content:
{text}"""

    response = client.messages.create(
        model="claude-opus-4-7",
        max_tokens=4096,
        system=system,
        tools=[EXTRACT_TOOL],
        tool_choice={"type": "tool", "name": "extract_knowledge"},
        messages=[{"role": "user", "content": user}],
    )
    for block in response.content:
        if block.type == "tool_use" and block.name == "extract_knowledge":
            return block.input
    return {"entities": [], "relationships": []}


def _chunk(text: str) -> list[str]:
    paragraphs = text.split("\n\n")
    chunks, current, size = [], [], 0
    for para in paragraphs:
        if size + len(para) > MAX_CHUNK and current:
            chunks.append("\n\n".join(current))
            current, size = [para], len(para)
        else:
            current.append(para)
            size += len(para)
    if current:
        chunks.append("\n\n".join(current))
    return chunks


def _merge(results) -> dict:
    entities: dict[str, dict] = {}
    relationships: list[dict] = []
    for result in results:
        for e in result.get("entities", []):
            entities.setdefault(e["label"], e)
        for r in result.get("relationships", []):
            if r["source"] in entities and r["target"] in entities:
                relationships.append(r)
    return {"entities": list(entities.values()), "relationships": relationships}
