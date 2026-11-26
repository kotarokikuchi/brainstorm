// Demo data of the README screenshots (tools/screenshots.mjs), one file per interface language.
// STRINGS: English text used in screenshots.mjs → translation; a missing key stays in English. "board:" keys
// only apply to the board, where the text has to fit inside a shape.
export const STRINGS = {
  'Product launch': '製品ローンチ', 'Research': 'リサーチ', 'User interviews': 'ユーザーインタビュー',
  'Competitors': '競合', 'Pricing': '価格設定', 'Positioning': 'ポジショニング', 'Survey results': 'アンケート結果',
  'Product': 'プロダクト', 'MVP scope': 'MVP の範囲', 'Must have': '必須', 'Nice to have': 'あれば嬉しい', 'Beta testers': 'ベータテスター',
  'Roadmap': 'ロードマップ', 'Risks': 'リスク', 'Timeline': 'スケジュール', 'Budget': '予算', 'Marketing': 'マーケティング',
  'Landing page': 'ランディングページ', 'board:Landing page': 'トップページ', 'Launch post': 'ローンチ記事', 'Draft by Friday': '金曜までに下書き',
  'Newsletter': 'ニュースレター', 'Demo video': 'デモ動画', 'Team': 'チーム', 'Design': 'デザイン', 'Engineering': 'エンジニアリング', 'Support': 'サポート',
  'Private beta — March': '限定ベータ — 3月', 'Public launch — May': '一般公開 — 5月',
  'Q1 goals': '第1四半期の目標', 'Growth': '成長', 'Sign-ups': '新規登録', 'Activation': 'アクティベーション', 'Quality': '品質',
  'Bug backlog': 'バグのバックログ', 'Test coverage': 'テストカバレッジ',
  'Reading list': '読書リスト', 'Books': '書籍', 'Articles': '記事', 'Talks': '講演',
  'Sign-up flow': '登録フロー', 'Visitor': '訪問者', 'Sign up?': '登録する？', 'yes': 'はい', 'no': 'いいえ',
  'Onboarding': '導入ガイド', 'First project': '初プロジェクト',
  'Send a reminder e-mail after 3 days': '3日後にリマインドメールを送る',
  'Measure: time from sign-up to first project': '計測：登録から最初のプロジェクトまでの時間',
  'Home page wireframe': 'ホームページのワイヤーフレーム',
  'Code review': 'コードレビュー', 'Commit messages': 'コミットメッセージ', 'Meeting notes': '議事録',
  'review': 'レビュー', 'engineering': 'エンジニアリング', 'security': 'セキュリティ', 'writing': 'ライティング', 'v1 – first draft': 'v1 – 最初の下書き',
  'Work': '仕事', 'Clients': 'クライアント', 'Personal': '個人', 'Prompt library': 'プロンプト集',
  'Phase 1': 'フェーズ 1', 'Milestones': 'マイルストーン',
  'Add an examples section and make the instructions more direct.': '例のセクションを追加して、手順をもっと簡潔にしてください。',  // request typed into the LLM assistant,
  'Draw the password recovery flow next to the sign-up.': "登録フローの横に、パスワード再設定のフローを描いてください。",  // request typed into the LLM assistant of a board,
  'Add a branch with the launch risks and what to do about each one.': "ローンチのリスクと、それぞれへの対応をまとめた枝を追加してください。",  // request typed into the LLM assistant of a map
};

// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: プルリクエストの正しさと分かりやすさをレビューする
---

# コードレビュー

## 使う場面

ユーザーが diff やプルリクエストのレビューを依頼したとき。

## 手順

1. コメントする前に diff 全体を読む。
2. まずバグを報告し、スタイルは最後にする。
`, `---
name: code-review
description: プルリクエストの正しさ、セキュリティ、分かりやすさをレビューする
---

# コードレビュー

## 使う場面

ユーザーが diff、ブランチ、プルリクエストのレビューを依頼したとき。

## 手順

1. コメントする前に **diff 全体**を読む。
2. まずバグ、次にセキュリティの問題を報告し、スタイルは最後にする。
3. 指摘ごとに \`ファイル:行\` と具体的な失敗シナリオを示す。

> 読んでいないコードは決して承認しない。

| 重大度 | 意味 |
|--------|------|
| 重大 | データ損失またはセキュリティホール |
| 重要 | 誤った動作 |
| 軽微 | 読みやすさ |

## チェックリスト

- [x] テストが変更をカバーしている
- [ ] エラー経路が処理されている
`];
