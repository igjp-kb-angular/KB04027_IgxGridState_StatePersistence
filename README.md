# IgxTreeGrid と IgxHierarchicalGrid で状態の保存・復元を行う

IgxTreeGrid と IgxHierarchicalGrid の状態 (ソート、フィルター、ページング、列の並びなど) を保存して復元するサンプルです。
`igxGridState` ディレクティブの `getState` メソッドで状態を取得して `localStorage` に保存し、`setState` メソッドで保存した状態を設定します。
IgxHierarchicalGrid 用と IgxTreeGrid 用の 2 つのプロジェクトが入っています。

詳しい解説は、KB 記事「[IgxTreeGridとIgxHierarchicalGridで状態の保存・復元を行う](https://kb.jp.infragistics.com/?p=4027)」を参照してください。

## ポイント

- [kb4027-hgrid/src/app/app.component.html](kb4027-hgrid/src/app/app.component.html): IgxHierarchicalGrid に `igxGridState` ディレクティブを付け、保存と復元のボタンを置いています。
- [kb4027-hgrid/src/app/app.component.ts](kb4027-hgrid/src/app/app.component.ts): `getState` で取得した状態を `localStorage` に保存し、`setState` で復元しています。
- [kb4027-treegrid/src/app/app.component.html](kb4027-treegrid/src/app/app.component.html): IgxTreeGrid に同じ `igxGridState` ディレクティブを付けています。
- [kb4027-treegrid/src/app/app.component.ts](kb4027-treegrid/src/app/app.component.ts): IgxTreeGrid の状態を同じ方法で保存、復元しています。

## 実行方法

Node.js と npm が必要です。`kb4027-hgrid` または `kb4027-treegrid` フォルダーで、次のコマンドを実行します。

```powershell
npm install
npm start
```

Ignite UI for Angular 10.1 と Angular 10 で作成した時点の版のまま保存してあります。

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
