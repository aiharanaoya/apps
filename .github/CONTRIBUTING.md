# コミットとプルリクエスト

## コミット

件名は `type(scope): summary` の形式で、英語の動詞から始まる短い要約を書く。対象がリポジトリ全体なら scope は省略できる。

- `fix(frontend): preserve drafts while submitting messages`
- `test(frontend): cover message refresh and fetch errors`
- `build(backend): validate the Worker bundle without deploying`

機能追加は `feat`、不具合修正は `fix`、テストは `test`、ビルドは `build`、CI は `ci`、文書は `docs`、その他の保守は `chore` を使う。

独立して取り消せる変更はコミットを分ける。依存関係の変更と対応するロックファイルの差分は同じコミットに含める。理由や制約が件名から伝わらない場合は本文に補足する。

## プルリクエスト

1. ひとつの目的に絞り、独立してレビュー・マージできる別の作業は別の PR にする。
2. タイトルはコミット件名と同じ形式で、PR 全体の目的を表す。
3. [テンプレート](./pull_request_template.md) に沿って日本語で記載する。検証には実際に確認した結果を書く。
4. `main` 向けにドラフトを作成し、差分と [CI](./workflows/ci.yml) を確認する。レビューを依頼するときは PR のリンクと判断が必要な点を伝える。
