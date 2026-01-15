import { expect } from 'vitest';
import { getEmbedding } from './client';
import { cosineSimilarity } from './math';

interface SemanticMatcherResult {
  pass: boolean;
  message: () => string;
}

export async function toBeSemanticallySimilar(
  received: string,
  expected: string,
  threshold = 0.8 // デフォルトの閾値（0.0 ~ 1.0）
): Promise<SemanticMatcherResult> {
  // Embeddingの取得（並列実行して高速化）
  const [vecReceived, vecExpected] = await Promise.all([
    getEmbedding(received),
    getEmbedding(expected),
  ]);

  // 類似度計算
  const similarity = cosineSimilarity(vecReceived, vecExpected);
  const pass = similarity >= threshold;

  return {
    pass,
    message: () => {
      // エラー時に表示されるメッセージ
      const expectedStr = `Expected similarity: >= ${threshold}`;
      const actualStr = `Actual similarity: ${similarity.toFixed(4)}`;
      
      if (pass) {
        return `Expected texts NOT to be semantically similar.\n${expectedStr}\n${actualStr}`;
      } else {
        return `Expected texts to be semantically similar.\n${expectedStr}\n${actualStr}\n\nReceived: "${received}"\nTarget:   "${expected}"`;
      }
    },
  };
}