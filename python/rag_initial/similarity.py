import numpy as np


def cosine_similarity(vec1, vec2):
    """Calculate the cosine similarity between two vectors."""
    norm_vec1 = np.array(vec1)
    norm_vec2 = np.array(vec2)
    
    return np.dot(norm_vec1, norm_vec2) / (np.linalg.norm(norm_vec1) * np.linalg.norm(norm_vec2))





# we will give two vectors and it will return the cosine similarity between them. The output will be a value between -1 and 1,
#  where 1 means the vectors are identical, 0 means they are orthogonal (no similarity), and -1 means they are diametrically
#  opposed.