import { expect } from 'vitest';
import { toBeSemanticallySimilar } from './matcher';

// Vitestにマッチャーを拡張登録
expect.extend({
  toBeSemanticallySimilar,
});