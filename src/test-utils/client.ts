import fs from 'node:fs';
import path from 'node:path';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// キャッシュファイルのパス（プロジェクトルートに作成）
const CACHE_FILE = path.resolve(process.cwd(), '.semantic-cache.json');

// メモリ内キャッシュ
let cache: Record<string, number[]> = {};

// 起動時にキャッシュファイルをロード
if (fs.existsSync(CACHE_FILE)) {
  try {
    cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
  } catch (e) {
    console.warn('Failed to load semantic cache, starting fresh.');
  }
}

// 終了時（または定期的に）キャッシュを保存する関数
function saveCache() {
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));
}

export async function getEmbedding(text: string): Promise<number[]> {
  // 1. キャッシュにあればそれを返す
  if (cache[text]) {
    return cache[text];
  }

  // 2. なければAPIをコール
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-3-small', // 安価で高性能なモデル
      input: text,
    });
    
    const embedding = response.data[0].embedding;
    
    // 3. キャッシュに保存
    cache[text] = embedding;
    saveCache(); // 実運用ではプロセス終了時のみ保存するよう最適化してもOK
    
    return embedding;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to fetch embedding');
  }
}