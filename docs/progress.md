# 進捗メモ

新しい日付を上に足していきます。別のPCで始めるときは、まずこのファイルと CLAUDE.md を読みます。

## 次にやること（候補）

- [ ] 別のPCで `git pull` → `npm install` → `.env.local` を作成して、ログインを試す
- [ ] パスワード再設定（「パスワードを忘れた場合」）をつくる
- [ ] ログイン後のページに内容を足す（例：Supabase のテーブルからデータを表示する）
- [ ] ブランチを作って PR 経由でマージする流れを練習する

## 2026-11-28

### できたこと

- 2台目のPCで作業できるようにした
  - GitHub Desktop に既存のフォルダを登録（Add local repository）。HTTPS で接続するので SSH の設定は不要
  - デスクトップの保存場所を OneDrive から `C:\Users\<ユーザー名>\Desktop` に戻した（プロパティ → 場所 → 標準に戻す）
  - リポジトリは `Desktop\project\react-practice` に置いた（`project` はただの入れ物フォルダ）
  - `npm install` で `node_modules` を作成（GitHub には上がっていないため）
- Tailwind CSS v4 を導入（コミット `256ca71 tailwind add`）
- Tailwind でログイン画面を作成し、Supabase の認証につないだ（コミット `f9cf77a`）
  - ログイン・新規登録・ログアウト・ログイン状態の保持
  - Supabase の既存プロジェクトを Restore して利用
  - `.env.local` に URL とキーを保存（Git には入れない）、`.env.example` をひな形として追加
- CLAUDE.md とこの進捗メモ、マニュアル PDF（追補 2026-11-28）をリポジトリに追加

### 決めたこと・わかったこと

- Node.js は v24（LTS）のまま。2台のPCでメジャーバージョンをそろえる
- `git add` だけでは push されない。`Everything up-to-date` と出たら commit を忘れていないか確認する
- Supabase の確認メールのリンクは、Supabase 側で確認を済ませてから Site URL に転送する。転送先が開けなくても確認は完了している
- 練習用の会話そのものは Git に入れず、要点をこのファイルにまとめる

### 気になっていること

- `.claude/launch.json`（Claude がブラウザで画面を確認するための設定）がコミットに入っている。害はないが、外すなら `git rm --cached .claude/launch.json` と `.gitignore` への追加
