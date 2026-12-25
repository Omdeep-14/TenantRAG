from functools import lru_cache

from pydantic_settings import BaseSettings,SettingsConfigDict


class Settings(BaseSettings):
    app_name:str = "TenantRAG AI Service"
    environment:str = "development"
    api_v1_prefix: str = "/api/v1"
    
    embedding_model: str = "BAAI/bge-small-en-v1.5"

    model_config=SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

@lru_cache
def get_settings() -> Settings:
    return Settings()