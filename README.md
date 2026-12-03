# obsidian_tool_001

Obsidian 用カスタムプラグイン（TypeScript + esbuild）。

## 構成

```
src/main.ts        プラグイン本体（コマンド・リボンアイコン登録）
src/settings.ts    設定項目と設定画面
manifest.json      プラグイン情報（id / name / version など）
styles.css         プラグイン用 CSS
esbuild.config.mjs ビルド設定
```

## 開発手順

```bash
npm install
npm run dev     # 監視モードでビルド（保存のたびに main.js を再生成）
npm run build   # 型チェック + 本番ビルド
```

### Obsidian で動かす

1. テスト用 Vault の `.obsidian/plugins/obsidian-tool-001/` を作成
2. `main.js` / `manifest.json` / `styles.css` をそこへコピー（またはこのリポジトリごとそこに clone）
3. Obsidian の「設定 → コミュニティプラグイン」で制限モードをオフにし、本プラグインを有効化
4. コード変更後はプラグインを無効→有効で再読み込み（[Hot-Reload](https://github.com/pjeby/hot-reload) プラグインを入れると自動化できます）

## 現在の機能（サンプル）

- リボンアイコン / コマンド「Show greeting」: 設定したメッセージを通知
- コマンド「Insert timestamp at cursor」: カーソル位置に `YYYY-MM-DD HH:mm` を挿入
- 設定画面: 通知メッセージの変更

## リリース

`npm version patch` で `manifest.json` と `versions.json` のバージョンが更新されます。
GitHub Release に `main.js` / `manifest.json` / `styles.css` を添付して配布します。
