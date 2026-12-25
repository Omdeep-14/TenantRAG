def clean_text(text: str) -> str:
    text = text.replace("\r\n", "\n")
    text = text.replace("\r", "\n")

    lines = [line.strip() for line in text.splitlines()]

    return "\n".join(
        line for line in lines if line
    )


def split_text(
    text: str,
    chunk_size: int = 1000,
    chunk_overlap: int = 150,
) -> list[str]:

    if chunk_size <= 0:
        raise ValueError("Chunk size must be positive")

    if chunk_overlap < 0 or chunk_overlap >= chunk_size:
        raise ValueError("Invalid chunk overlap")

    text = clean_text(text)

    if not text:
        return []

    chunks = []
    start = 0
    text_length = len(text)

    while start < text_length:
        end = min(start + chunk_size, text_length)

        if end < text_length:
            minimum_boundary = start + int(chunk_size * 0.7)

            boundaries = [
                text.rfind("\n\n", minimum_boundary, end),
                text.rfind("\n", minimum_boundary, end),
                text.rfind(". ", minimum_boundary, end),
                text.rfind(" ", minimum_boundary, end),
            ]

            boundary = max(boundaries)

            if boundary > start:
                end = boundary + 1

        chunk = text[start:end].strip()

        if chunk:
            chunks.append(chunk)

        if end >= text_length:
            break

        next_start = end - chunk_overlap

        
        start = max(next_start, start + 1)

    return chunks


def create_document_chunks(
    pages: list[dict],
    chunk_size: int = 1000,
    chunk_overlap: int = 150,
) -> list[dict]:

    result = []

    for page in pages:
        page_chunks = split_text(
            page["text"],
            chunk_size,
            chunk_overlap,
        )

        for chunk in page_chunks:
           

            result.append({
                "chunk_index": len(result),
                "page_number": page["page_number"],
                "text": chunk,
                "char_count": len(chunk),
            })

    return result