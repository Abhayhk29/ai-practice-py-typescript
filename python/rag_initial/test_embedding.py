from openai import OpenAI
from similarity import cosine_similarity
import os

client = OpenAI(
    base_url="http://localhost:11434/v1",
    api_key="ollama"
)


# response = client.embeddings.create(
#     model="nomic-embed-text",
#     input="python code for embedding, and then use it for retrieval"
# )

# response2 = client.embeddings.create(
#     model="nomic-embed-text",
#     input="chant hare krishna and be happy"
# )

# embedding_vector = response.data[0].embedding
# embedding_vector2 = response2.data[0].embedding

# similarity_score = cosine_similarity(embedding_vector, embedding_vector2)

# print("Similarity score:", similarity_score)
# # print("Embedding vector:", embedding_vector)
# print(type(embedding_vector))  # This should print <class 'list'>
# print("Length of embedding vector:", len(embedding_vector))  # This should print the length of the embedding vector

def create_embedding_vector(text: str):
    response = client.embeddings.create(
        model=os.getenv("EMBEDDING_MODEL"),
        input=text
    )
    return response.data[0].embedding