# CLAUDE.md

React と Git の練習用リポジトリです。持ち主は初学者なので、説明は日本語で、手順は1つずつ、専門用語には短い説明を添えてください。

## ほかのリポジトリ

練習から作ったアプリは、アプリごとに別のリポジトリにしています。

- 定期テストの記録アプリ：`..\exam-records`（GitHub: ryokuun81-gif/exam-records、Private）

## 最初に読むもの

- 進捗と次にやること: [docs/progress.md](docs/progress.md)
- Git・GitHub の操作マニュアル（PDF）: [docs/Git-React-Practice-Manual.pdf](docs/Git-React-Practice-Manual.pdf)

作業の区切りで docs/progress.md を更新します（完了したこと・決めたこと・次にやること）。

## 構成

- Vite 8 + React 19（JavaScript、TypeScript なし）
- Tailwind CSS v4（`@tailwindcss/vite` プラグイン。`src/index.css` は `@import "tailwindcss";` のみ）
- Supabase 認証（`@supabase/supabase-js`、メールとパスワード）

| ファイル | 役割 |
|---|---|
| `src/App.jsx` | ログイン状態（session）を見て、HomePage か LoginPage を表示 |
| `src/LoginPage.jsx` | ログインと新規登録のフォーム |
| `src/HomePage.jsx` | ログイン後の画面（ログアウトボタン） |
| `src/supabaseClient.js` | Supabase の接続。設定がないときは `null` |
| `src/Practice.jsx` | 以前の練習コード（カウンター、名前入力）。今は表示していない |
| `docs/manual/` | マニュアル PDF の追補ページの元データ（HTML） |

## セットアップ（別のPCで始めるとき）

```powershell
git pull
npm install
```

`.env.example` をコピーして `.env.local` を作り、Supabase の Project URL と Publishable key を書きます。そのあと `npm run dev`（http://localhost:5173）。

## 守ること

- `.env.local` は Git に入れない（`.gitignore` の `*.local` で除外済み）。キーはコードに直接書かない。
- ブラウザ側で使うのは Publishable key（`sb_publishable_...`）だけ。Secret key や `service_role` は使わない。
- このリポジトリは **Public**。メールアドレスやキーなど、公開したくない情報をファイルに書かない。
- コミット・push は持ち主が確認してから行う。持ち主はコマンド（`git add` → `git commit` → `git push`）と GitHub Desktop の両方を使う。
- 変更後は `npx eslint src` と `npx vite build` で確認する。

## Supabase の設定（ダッシュボード側）

- メール確認（Confirm email）はオン。登録後、確認メールのリンクを開いてからログインする。
- Authentication → URL Configuration の Site URL は `http://localhost:5173`。
- Free プランなので、しばらく使わないとプロジェクトが一時停止する。ログインできないときは、ダッシュボードで Restore する。
