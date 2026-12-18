# ののいち冬の町コン 申込LP

2027年1月16日（土）野々市市交遊舎で開催する町コンの告知・申込ページです。

- `index.html` … LP本体（GitHub Pages で公開）
- `gas-form-receiver.js` … 申込データを Google スプレッドシートに保存する Apps Script

## 設定

`index.html` 末尾の `CONFIG` を編集します。

| 項目 | 内容 |
|---|---|
| `endpoint` | Apps Script のウェブアプリURL。空のままだと申込は送信されません |
| `fee` | 参加費の表示（例: `男性 5,000円 ／ 女性 2,000円`） |
| `organizer` | 主催者名 |

## 申込データの保存（Google スプレッドシート）

1. スプレッドシートを新規作成し「拡張機能 > Apps Script」を開く
2. `gas-form-receiver.js` の内容を貼り付けて保存
3. 「デプロイ > 新しいデプロイ > ウェブアプリ」（実行ユーザー: 自分／アクセス: 全員）
4. 発行されたURLを `CONFIG.endpoint` に設定
