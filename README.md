# Takashi's portfolio

[https://takashimelon.com/](https://takashimelon.com/)

## Tech stack

- [Next.js](https://nextjs.org/)（`output: 'export'` による静的エクスポート）
- [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/)（Static Assets で配信）
- GitHub Actions（チェック・PR プレビュー・本番デプロイ）

## Requirements

- [mise](https://mise.jdx.dev/)（Node.js と actionlint のバージョンは [`mise.toml`](./mise.toml) で管理しています）

## Setup

```bash
$ git clone https://github.com/takashi0602/portfolio.git

$ cd portfolio

$ mise trust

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

# ESLint・Prettier・型チェック（CI と同じチェック。型チェックは Next.js のルート型を生成してから行う）
$ npm run check:eslint
$ npm run check:prettier
$ npm run typecheck

# ESLint・Prettier で自動修正する
$ npm run fix:eslint
$ npm run fix:prettier
```

デプロイは GitHub Actions だけで行います（[Deployment](#deployment)）。

## Git hooks

[lefthook](https://lefthook.dev/) を使っています。`npm install` 時に自動で設定され、コミット時にステージしたファイルへ次を実行します（設定は [`lefthook.yml`](./lefthook.yml)）。

- ESLint（`--fix`）と Prettier（`--write`）。修正したファイルはステージし直します
- `.github/workflows/` の変更に actionlint

## Dependencies

- npm パッケージと GitHub Actions は [Dependabot](./.github/dependabot.yml) が毎週月曜に更新 PR を作ります（minor / patch は 1 本にまとめます）。CI が通ったら手動でマージしてください。マージすると本番にデプロイされます。
- Node.js と actionlint は mise で管理しているため、Dependabot の対象外です。必要に応じて手動で更新します。
- `npm install` で `ERESOLVE overriding peer dependency` の警告が 3 件出ます。eslint-config-next は ESLint 10 に対応していますが、同梱の eslint-plugin-react / import / jsx-a11y が peerDependencies に ESLint 10 をまだ書いていないためで、動作には影響しません。

```bash
# 新しいバージョンを確認する
$ mise outdated --bump

# mise.toml を最新版に書き換えてインストールする（例: node）
$ mise upgrade --bump node
```

## Deployment

[`.github/workflows/ci.yaml`](./.github/workflows/ci.yaml) がデプロイまで行います。

- **Pull Request**：lint・フォーマット・ビルドのチェック後、`wrangler versions upload --preview-alias pr-<番号>` でプレビューを発行し、URL を PR にコメントします。
- **main への push**：チェック後、`wrangler deploy` で本番（https://takashimelon.com/）にデプロイします。

カスタムドメイン（takashimelon.com）は [`wrangler.jsonc`](./wrangler.jsonc) の `routes` で管理しています。本番の workers.dev は無効で、PR プレビュー用の Preview URL だけを有効にしています。

GitHub に次の設定が必要です。

| 種類        | 名前                    | 内容                                                                                                                   |
| ----------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Secret      | `CLOUDFLARE_API_TOKEN`  | Cloudflare の API トークン（テンプレート「Edit Cloudflare Workers」。対象はこのアカウントとゾーン `takashimelon.com`） |
| Secret      | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare のアカウント ID                                                                                             |
| Environment | `production`            | 本番デプロイ用。デプロイできるブランチを `main` に限定                                                                 |
