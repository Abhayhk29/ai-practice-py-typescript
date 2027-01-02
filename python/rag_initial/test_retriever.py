from retriver import load_documents_from_directory, retrieve

def test_load_documents_from_directory():
    documents = load_documents_from_directory()
    for name, content in documents.items():
        print(f"Document Name: {name}")
        print(f"Content: {content[:100]}...")  # Print first 100 characters of content
        print("=" * 50)

def retrieve_data(question: str):
    response = retrieve(question)
    print(f"Response: {response}")

test_load_documents_from_directory()
retrieve_data('krishna')