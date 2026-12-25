from fastapi import APIRouter,File,HTTPException,UploadFile
from pypdf.errors import PdfReadError
from app.services.document_extractor import extract_document
from app.services.chunker import create_document_chunks
from app.schemas.document import DocumentIngestionResponse

router = APIRouter()

MAX_FILE_SIZE =  10*1024*1024

@router.post(
    "/ingest",
    response_model=DocumentIngestionResponse
)
async def ingest_document(
    file:UploadFile = File(...),
):
    filename = file.filename or ""

    if not filename or "." not in filename:
        raise HTTPException(
            status_code=400,
            detail="Invalid filename"
        )

    extension = filename.rsplit(".",1)[-1].lower()

    if extension not in {"pdf","txt"}:
        raise HTTPException(
            status_code=400,
            detail = "Only PDF and TXT files are supported"
        )

    content = await file.read(MAX_FILE_SIZE + 1)

    if not content:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty"
        )

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail = "File exceeds 10 MB limit"

        )

    try:
        pages = extract_document(filename,content)

        chunks = create_document_chunks(pages)

    except(ValueError,UnicodeDecodeError,PdfReadError) as error:
        raise HTTPException(
            status_code=400,
            detail=f"Document processing failed: {error}"
        ) from error

    return DocumentIngestionResponse(
        filename=filename,
        total_pages=len(pages),
        total_chunk=len(chunks),
        chunks=chunks
    )

