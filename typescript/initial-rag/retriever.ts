import path from 'path';
import * as fsp from 'fs/promises';

interface FileData {
  name: string;
  content: string;
}

async function loadDocuments(folderPath: string): Promise<FileData[]> {
  const entries = await fsp.readdir(folderPath);
  const results: FileData[] = [];

  for (const entry of entries) {
    const fullPath = path.join(folderPath, entry);
    const stats = await fsp.stat(fullPath);
    // Skip subdirectories; only read files
    if (stats.isFile()) {
      const content = await fsp.readFile(fullPath, 'utf-8');

      results.push({
        name: entry,
        content,
      });
    }
  }

  return results;
}

export { loadDocuments, type FileData };