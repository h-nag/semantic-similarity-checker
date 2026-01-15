import { describe, it, expect } from 'vitest';
// 型定義ファイルが正しく配置されていれば import なしで保管が効きます

describe('AI Agent Semantic Tests', () => {
  it('should answer roughly correct return policy', async () => {
    // 実際にはAgentからのレスポンス
    const agentResponse = "開封していなければ、30日以内なら返品を受け付けます。";
    
    // 正解データ（期待する意味）
    const expectedAnswer = "購入後30日以内の未開封品は返品可能です。";

    // テスト実行
    await expect(agentResponse).toBeSemanticallySimilar(expectedAnswer);
  });

  it('should fail if meanings are different', async () => {
    const agentResponse = "返品は一切受け付けていません。";
    const expectedAnswer = "購入後30日以内の未開封品は返品可能です。";

    // これは失敗するはず（.notをつければ成功する）
    await expect(agentResponse).not.toBeSemanticallySimilar(expectedAnswer);
  });
  
  it('checks with strict threshold', async () => {
    const res = "それは猫です";
    const exp = "それは子猫です";
    
    // 閾値を0.9に上げて厳密にチェック
    await expect(res).toBeSemanticallySimilar(exp, 0.9);
  });
});