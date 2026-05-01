import io
from pathlib import Path


def extract_file(filename: str, content: bytes) -> dict:
    """Return {type, content?} or {type, sheets: {name: text}}."""
    ext = Path(filename).suffix.lower()
    if ext == ".pdf":
        return _pdf(content)
    if ext in (".docx", ".doc"):
        return _docx(content)
    if ext in (".xlsx", ".xls"):
        return _excel(content)
    if ext == ".csv":
        return _csv(content, filename)
    if ext in (".txt", ".md", ".json", ".xml"):
        return {"type": "text", "content": content.decode("utf-8", errors="replace")}
    raise ValueError(f"Unsupported file type: {ext}. Supported: PDF, DOCX, XLSX, XLS, CSV, TXT.")


def _pdf(content: bytes) -> dict:
    import pypdf

    reader = pypdf.PdfReader(io.BytesIO(content))
    pages = []
    for page in reader.pages:
        text = page.extract_text()
        if text:
            pages.append(text)
    return {"type": "pdf", "content": "\n\n".join(pages)}


def _docx(content: bytes) -> dict:
    import docx

    doc = docx.Document(io.BytesIO(content))
    paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
    return {"type": "docx", "content": "\n\n".join(paragraphs)}


def _excel(content: bytes) -> dict:
    import pandas as pd

    xf = pd.ExcelFile(io.BytesIO(content))
    sheets: dict[str, str] = {}
    for name in xf.sheet_names:
        df = pd.read_excel(xf, sheet_name=name)
        if df.empty:
            continue
        sheets[str(name)] = df.to_string(index=False, max_rows=500)
    return {"type": "excel", "sheets": sheets}


def _csv(content: bytes, filename: str) -> dict:
    import pandas as pd

    df = pd.read_csv(io.BytesIO(content))
    sheet_name = Path(filename).stem
    return {"type": "csv", "sheets": {sheet_name: df.to_string(index=False, max_rows=500)}}
