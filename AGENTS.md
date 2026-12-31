# 開発メモ

- ルートで pnpm を実行する。共有する依存のバージョンは pnpm-workspace.yaml の catalog で管理し、ロックファイルはルートに集約する。
- 共通部品は packages/ui/src/components、アプリ固有の画面と状態は各アプリの src に置く。共通UIは @aiharanaoya/ui から利用する。
- TanStack Router の routeTree.gen.ts は生成物。ルートを変更するときは src/routes を編集し、対象の Vite ビルドで再生成する。
- 変更後は pnpm lint、pnpm typecheck、pnpm test、pnpm build で確認する。共通UIの変更時は pnpm storybook:build も実行する。
