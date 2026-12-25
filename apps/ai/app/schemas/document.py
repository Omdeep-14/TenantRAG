from pydantic import BaseModel,Field ,field_validator

class DocumentChunk(BaseModel):
    chunk_index:int
    page_number:int | None
    text:str
    char_count: int

class DocumentIngestionResponse(BaseModel):
    filename:str
    total_pages:int
    total_chunk:int
    chunks:list[DocumentChunk]

