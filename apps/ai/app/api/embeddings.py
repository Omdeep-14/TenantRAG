from fastapi import APIRouter

from app.core.config import get_settings
from app.schemas.embedding import (
    DocumentEmbeddingRequest,
    QueryEmbeddingRequest,
    EmbeddingResponse,
)
from app.services.embedding_service import (
    generate_document_embeddings,
    generate_query_embedding,
)


router = APIRouter()


@router.post(
    "/documents",
    response_model=EmbeddingResponse,
)
def embed_documents(
    request: DocumentEmbeddingRequest,
):
    settings = get_settings()

    embeddings = generate_document_embeddings(
        request.texts
    )

    return EmbeddingResponse(
        model=settings.embedding_model,
        dimensions=len(embeddings[0]),
        embeddings=embeddings,
    )


@router.post(
    "/query",
    response_model=EmbeddingResponse,
)
def embed_query(
    request: QueryEmbeddingRequest,
):
    settings = get_settings()

    embedding = generate_query_embedding(
        request.query
    )

    return EmbeddingResponse(
        model=settings.embedding_model,
        dimensions=len(embedding),
        embeddings=[embedding],
    )