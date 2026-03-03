# 焚火の語らい

焚火の映像・音を前に、ユーザーが心の内をつぶやくと、焚火の傍にいる友人のようなAIが温かく返答するWebアプリ。
メタバースセミナー2026のためのインタラクティブアートのデモ。

---

## 動作環境

- Python

---

## セットアップ

### 1. 依存パッケージのインストール

```bash
pip install -r requirements.txt
```

### 2. 環境変数の設定

```bash
cp .env.example .env
```

`.env` を開き、取得したAPIキーを設定する：

```
GOOGLE_API_KEY=発行したAPIキーをここに貼る
VERTEX_AI_MODEL=gemini-2.0-flash
SECRET_KEY=任意のランダム文字列（何でもよい）
```

### 4. サーバー起動

```bash
python app.py
```

ブラウザで http://localhost:5000 を開く。

---

## 使い方

1. 画面下部の入力欄にテキストを入力して送信（Enterキーまたは送信ボタン）
2. AIが焚火の傍の友人として返答する
3. 会話はブラウザセッション内のみ保持（リロードでリセット）

**管理者向け:** 右上のリセットボタンで会話履歴をクリアできる。

---

## ファイル構成

```
├── app.py               # Flaskバックエンド（SSEストリーミング）
├── requirements.txt
├── .env.example         # 環境変数テンプレート
├── templates/
│   └── index.html       # メインUI
└── static/
    ├── css/style.css    # 焚火アニメーション・星空スタイル
    └── js/main.js       # フロントエンドロジック（Web Audio・Canvas）
```

---

## 注意事項

- `.env` はGit管理対象外（`.gitignore` 設定済み）。APIキーをコミットしないこと。
- ブラウザのオートプレイ制限により、焚火の音は最初のユーザー操作後に再生される。
