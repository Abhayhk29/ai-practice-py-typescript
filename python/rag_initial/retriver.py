from pathlib import Path


def load_documents_from_directory():
    documents = {}
    folder_path = Path("knowledge")
    for file_path in folder_path.glob("*.txt"):
        documents[file_path.name] = file_path.read_text(encoding="utf-8")

    return documents


def retrieve(question: str):
    documents = load_documents_from_directory()
    for name, content in documents.items():
        if question.lower() in content.lower():
            return f"Found in {name}: {content}..."  # Return first 100 characters of the content

    return "No relevant information found in the documents."

