from fastapi import FastAPI

from app.api.health import router as health_router
from app.core.config import get_settings
from app.api.document import router as document_router
from app.api.embeddings import router as embeddings_router

settings = get_settings()

app = FastAPI(
    title = settings.app_name,
    version="0.1.0",
)

app.include_router(
    health_router,
    prefix=settings.api_v1_prefix,
    tags=["Health"]
)

app.include_router(
    document_router,
    prefix=f"{settings.api_v1_prefix}/documents",
    tags=["Documents"]
)

app.include_router(
    embeddings_router,
    prefix=f"{settings.api_v1_prefix}/embeddings",
    tags=["Embeddings"],
)

@app.get("/")
async def root():
    return{
        "message":"Tenant AI Service",
        "status":"running"
    }