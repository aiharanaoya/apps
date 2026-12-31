# Apps

[![CI](https://github.com/aiharanaoya/apps/actions/workflows/ci.yml/badge.svg)](https://github.com/aiharanaoya/apps/actions/workflows/ci.yml)

野球チームの選手管理アプリとメッセージボードを、共通のReactコンポーネントで開発するpnpmワークスペースです。

## ローカルで起動する

Node.js 24.22.2 と pnpm 11.22.0 を使います。リポジトリのルートで実行してください。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

| 開発対象                                                                                                | 個別起動         | URL                                                         |
| ------------------------------------------------------------------------------------------------------- | ---------------- | ----------------------------------------------------------- |
| [選手管理](apps/react-vite-app/)                                                                        | `pnpm dev:react` | http://localhost:5173                                       |
| [メッセージボード](apps/hono-react-vite-app/frontend/) と [Hono API](apps/hono-react-vite-app/backend/) | `pnpm dev:hono`  | http://localhost:5174 と http://localhost:8787/api/messages |
| [UIカタログ](packages/ui/src/catalog/)                                                                  | `pnpm catalog`   | http://localhost:5175                                       |
| [Storybook](packages/ui/.storybook/)                                                                    | `pnpm storybook` | http://localhost:6006                                       |

`pnpm dev` は2つの画面とAPIを起動します。UIカタログとStorybookは別のターミナルで起動できます。

選手の変更はページを再読み込みすると初期化されます。メッセージはWorkerのメモリ上に保存され、永続化されません。別のAPIを使う場合は、フロントエンドの `apps/hono-react-vite-app/frontend/.env.local` で `VITE_API_URL` にAPIのオリジンを指定してください。

## 共通UIを変更する

両アプリの `@aiharanaoya/ui` は `workspace:*` で [packages/ui](packages/ui/) のソースを直接参照します。パッケージの公開、GitHub Packagesの認証、ライブラリの事前ビルドは不要です。

- [コンポーネント](packages/ui/src/components/) に実装、CSS Modules、テスト、Storybookの使用例を置きます。
- [公開API](packages/ui/src/index.ts) からエクスポートすると、各アプリから `import { Button } from '@aiharanaoya/ui'` のように参照できます。
- `@aiharanaoya/ui/styles` は [共通デザイントークン](packages/ui/src/tokens/tokens.css) を参照します。各コンポーネントのスタイルは実装から読み込みます。

## 検証とビルド

| コマンド               | 実行内容                                                     |
| ---------------------- | ------------------------------------------------------------ |
| `pnpm lint`            | Biomeによる書式とコードの確認                                |
| `pnpm typecheck`       | 全パッケージの型チェック                                     |
| `pnpm test`            | 選手管理・Hono API・共通UIのVitest                           |
| `pnpm build`           | 両フロントエンドとUIカタログの本番ビルド、Workerの型チェック |
| `pnpm storybook:build` | Storybookの静的ビルド                                        |
| `pnpm audit`           | 依存パッケージの脆弱性確認                                   |

各フロントエンドの出力先はそれぞれの `dist/`、UIカタログは `packages/ui/src/catalog/dist/`、Storybookは `packages/ui/storybook-static/` です。[CI](.github/workflows/ci.yml) は検証のみを行い、デプロイやパッケージ公開は行いません。

## 移行元

初期コードには次の公開リポジトリのスナップショットを使用しました。過去のコミットやIssueは各移行元で参照できます。

- [ui · 9052e2d](https://github.com/aiharanaoya/ui/tree/9052e2d)
- [react-vite-app · 9180d2a](https://github.com/aiharanaoya/react-vite-app/tree/9180d2a)
- [hono-react-vite-app · 33ee748](https://github.com/aiharanaoya/hono-react-vite-app/tree/33ee748)
