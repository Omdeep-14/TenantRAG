from pydantic import BaseModel, Field, field_validator


class DocumentEmbeddingRequest(BaseModel):
    texts: list[str] = Field(
        min_length=1,
        max_length=64,
    )

    @field_validator("texts")
    @classmethod
    def validate_texts(cls, texts: list[str]) -> list[str]:
        for text in texts:
            if not text.strip():
                raise ValueError("Text cannot be empty")

            if len(text) > 8000:
                raise ValueError("Text exceeds 8000 characters")

        return texts


class QueryEmbeddingRequest(BaseModel):
    query: str = Field(
        min_length=1,
        max_length=8000,
    )

    @field_validator("query")
    @classmethod
    def validate_query(cls, query: str) -> str:
        if not query.strip():
            raise ValueError("Query cannot be empty")

        return query


class EmbeddingResponse(BaseModel):
    model: str
    dimensions: int
    embeddings: list[list[float]]