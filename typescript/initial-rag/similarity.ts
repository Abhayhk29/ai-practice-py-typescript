import * as np from 'numpy-ts';

export function cosineSimilarity(vec1: number[], vec2: number[]): number {
    const normVec1 = np.array(vec1);
    const normVec2 = np.array(vec2);

    return np.dot(normVec1, normVec2) / (np.linalg.norm(normVec1) * np.linalg.norm(normVec2));
}
