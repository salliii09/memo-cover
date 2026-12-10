# MEMO COVER

撮るだけ。隠すだけ。覚えるだけ。

## 現在の機能
- PHOTO MEMORY：写真の読み込み、マーカー、消しゴム、取り消し・やり直し、教材保存
- 下敷きモード：保存教材の上に動かせるカバーシートを表示
- FLASHCARDS：表・裏の暗記カード作成
- MY LIBRARY：この端末に教材を保存
- AI STUDY：Gemini API経由で画像の要点・解説・クイズを生成

## 公開方法
このプロジェクトは Vercel での公開を想定しています。GitHub Pagesだけでは `/api/study` のサーバー機能は動きません。

1. VercelにGitHubアカウントでログインし、`salliii09/memo-cover` をImport
2. Project Settings → Environment Variables に `GEMINI_API_KEY` を追加
3. 値にはGoogle AI Studioで発行したGemini APIキーを入力（この値をGitHubに書かない）
4. Deploy。発行URLを友達に共有できます。

## 注意
- AIキーは必ずサーバー側の環境変数に保存します。
- 無料枠の上限や対象モデルはGoogle側で変更される場合があります。上限に達した場合は利用できないことがあります。
- 写真・教材は現在、各端末のブラウザ内（localStorage）に保存されます。別端末への自動同期はまだありません。
- AIに送った画像はGemini APIへ送信されます。個人情報や氏名などが写った画像は送らないでください。
- 保存データの削除はブラウザのサイトデータを消すと失われるため、必要な教材は別途保管してください。

## 技術
- 静的フロントエンド：HTML / CSS / JavaScript
- AI API：Gemini 3.5 Flash-Lite
- APIキーを隠すサーバーレスAPI：Vercel Functions
