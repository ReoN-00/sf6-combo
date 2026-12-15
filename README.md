# スト6 コンボ帳

スマホのホーム画面に追加して使う、スト6のコンボ早見表アプリ（PWA）。
データは使う人それぞれの端末に保存されます。

## GitHub Pagesで公開する手順

1. GitHubで新しいリポジトリを作る（例：`sf6-combo`、Public）
2. 「Add file」→「Upload files」で、このフォルダのファイルを全部アップロードして Commit
   - index.html / sw.js / manifest.webmanifest / icon-192.png / icon-512.png / apple-touch-icon.png / README.md
3. リポジトリの「Settings」→「Pages」
   - Source：Deploy from a branch
   - Branch：main ／ (root) → Save
4. 1〜2分後に `https://reon-00.github.io/sf6-combo/` で開けるようになる（リポジトリ名に合わせて変わる）

## iPhoneでアプリにする

1. Safariで上のURLを開く
2. 下の共有ボタン（□に↑）→「ホーム画面に追加」
3. ホーム画面の「コンボ帳」アイコンから開くと、全画面のアプリとして動く（オフラインでも開ける）

## データについて

- コンボはその端末の中に保存される（IndexedDBとlocalStorageの二重保存）
- ページを閉じても、アプリを再起動しても消えない
- アプリを削除する、Safariのデータを消す、機種変更する、のどれかをすると消える
  → ホーム画面の「バックアップを保存」でファイルに書き出して、iCloud Driveなどに保存しておく
  → 新しい端末では「バックアップから復元」で戻せる

## アプリを更新するとき

1. 新しい index.html をアップロードして上書き
2. `sw.js` の1行目近くにある `VERSION` の数字を上げてアップロード（例：`combobook-v1` → `combobook-v2`）
3. 使っている人のアプリには「新しいバージョンがあります」と出るので、タップすれば更新される
   （端末に保存されたコンボは消えない）
