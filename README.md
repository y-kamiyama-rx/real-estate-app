# real-estate-app

Supabase認証機能付きの不動産管理Webアプリ(React + Vite + TypeScript)。

## 機能

- メールアドレス＋パスワードによる会員登録・ログイン(Supabase Auth)
- ログイン後は物件一覧画面(ダミーデータ)に遷移
- 未ログインで物件一覧にアクセスするとログイン画面にリダイレクト
- ログアウト機能

## セットアップ

```bash
npm install
```

`.env.example` を参考に `.env` を作成し、SupabaseのProject URLとPublishable keyを設定してください(`.env` はGit管理外です)。

```
VITE_SUPABASE_URL=https://xxxxxxxxxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxxxxxxxxxxxxxxxxxxx
```

## 開発サーバー起動

```bash
npm run dev
```

## ビルド

```bash
npm run build
```
