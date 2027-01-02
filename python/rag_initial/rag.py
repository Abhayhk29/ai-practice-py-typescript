from retriver import load_documents_from_directory, retrieve
from openai import OpenAI
from dotenv import load_dotenv
import os
from test_embedding import create_embedding_vector
from similarity import cosine_similarity


load_dotenv()
client = OpenAI(api_key=os.getenv("API_KEY"), base_url=os.getenv("BASE_URL"))
documents = load_documents_from_directory()
document_embeddings = {}

for name, content in documents.items():
    embedding_vector = create_embedding_vector(content)
    document_embeddings[name] = embedding_vector

print("=" * 50)
print("Welcome to the AI Assistant!")
print("=" * 50)


while True:
    user_input = input("\nYou: ")
    if user_input.lower() in ["exit", "quit"]:
        print("Exiting the AI Assistant. Goodbye!")
        break

    question_embedding = create_embedding_vector(user_input)

    best_score = -1
    best_document = None

    for name, embedding in document_embeddings.items():
        score = cosine_similarity(question_embedding, embedding)
        if score > best_score:
            best_score = score
            best_document = name

    content = documents[best_document]

    prompt = f"Answer the question based on the following document content:\n\n{content}\n\nQuestion: {user_input}\nAnswer:"

    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=[
            {"role": "system", "content": "Answer only from the provided context."},
            {"role": "user", "content": prompt},
        ],
    )

    print("AI Assistant:", response.choices[0].message.content)