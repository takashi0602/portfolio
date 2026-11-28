# Takashi's portfolio

[https://takashimelon.com/](https://takashimelon.com/)

## Tech stack

- [Next.js](https://nextjs.org/)（`output: 'export'` による静的エクスポート）
- [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/)（Static Assets で配信）
- GitHub Actions（チェック・PR プレビュー・本番デプロイ）

## Requirements

- [mise](https://mise.jdx.dev/)（Node.js のバージョンは [`mise.toml`](./mise.toml) で管理しています）

## Setup

```bash
$ git clone https://github.com/takashi0602/portfolio.git

$ cd portfolio

$ mise install

$ npm install

$ npm run dev
```

## Scripts

```bash
# 開発サーバーを起動する
$ npm run dev

# out/ に静的ファイルを書き出す
$ npm run build

# ビルドして、Workers と同じ環境で http://localhost:8787 に配信する
$ npm run preview

# ビルドして、Cloudflare Workers に手動でデプロイする（通常は GitHub Actions が行う）
$ npm run deploy

$ npm run check:eslint

$ npm run check:prettier

$ npm run fix:eslint

$ npm run fix:prettier

$ npm run lint-staged
```

## Deployment

[`.github/workflows/ci.yaml`](./.github/workflows/ci.yaml) がデプロイまで行います。

- **Pull Request**：lint・フォーマット・ビルドのチェック後、`wrangler versions upload --preview-alias pr-<番号>` でプレビューを発行し、URL を PR にコメントします。
- **main への push**：チェック後、`wrangler deploy` で本番（https://takashimelon.com/）にデプロイします。

GitHub に次の設定が必要です。

| 種類        | 名前                           | 内容                                                                                     |
| ----------- | ------------------------------ | ---------------------------------------------------------------------------------------- |
| Secret      | `CLOUDFLARE_API_TOKEN`         | Cloudflare の API トークン（テンプレート「Edit Cloudflare Workers」）                    |
| Secret      | `CLOUDFLARE_ACCOUNT_ID`        | Cloudflare のアカウント ID                                                               |
| Variable    | `CLOUDFLARE_WORKERS_SUBDOMAIN` | `<サブドメイン>.workers.dev` の `<サブドメイン>` 部分（プレビュー URL の組み立てに使用） |
| Environment | `production`                   | 本番デプロイ用。デプロイできるブランチを `main` に限定                                   |
