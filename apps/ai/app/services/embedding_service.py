from functools import lru_cache
from app.core.config import get_settings
from fastembed import TextEmbedding

@lru_cache(maxsize=1)
def get_embedding_model()-> TextEmbedding:
    settings = get_settings()

    return TextEmbedding(
        model_name=settings.embedding_model,

    )

def generate_document_embeddings(
        text: list[str],
)->list[list[float]]:

    model = get_embedding_model()

    embeddings = model.embed(
        text,
        batch_size=32
    )

    return [
        embedding.tolist() for embedding in embeddings
    ]

def generate_query_embedding(
        query:str,
)->list[float]:

    model = get_embedding_model()
    embeddings= model.query_embed(query)
    embedding=next(iter(embeddings))

    return embedding.tolist()