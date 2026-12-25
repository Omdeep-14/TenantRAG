from io import BytesIO
from pypdf import PdfReader

def extract_pdf(file_content:bytes)-> list[dict]:
    reader = PdfReader(BytesIO(file_content))

    pages=[]

    for page_number,page in enumerate(reader.pages,start=1):
        text = page.extract_text() or ""

        if text.strip():
            pages.append({
                "page_number":page_number,
                "text":text

            })

    return pages

def extract_txt(file_content:bytes)->list[dict]:
    text = file_content.decode("utf-8-sig")

    return [{
        "page_number":None,
        "text":text 
    }]

def extract_document(
        filename:str,
        file_content:bytes
)-> list[dict]:

    
    extension = filename.lower().rsplit(".",1)[-1]

    if extension == "pdf":
        return extract_pdf(file_content)

    if extension == "txt":
        return extract_txt(file_content)

    raise ValueError("Unsupported document format")