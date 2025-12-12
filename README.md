# AIVideoEditing - Remotion歌詞ビデオプロジェクト

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.gif">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

## 概要

Remotionを使用した歌詞ビデオ生成プロジェクト。
2つのスタイル（原稿用紙風・グリッチエフェクト）で歌詞をアニメーション表示します。

### 実装済み機能

- **原稿用紙スタイル** (`Lyrics`): 縦書き日本語テキストと原稿用紙グリッド
- **グリッチエフェクト** (`GlitchLyrics`): RGBチャンネル分離、ノイズ、歪み効果
- 歌詞の重なり回避アルゴリズム
- ランダム配置とフェードイン・アウトアニメーション

## ディレクトリ構造

```
AIVideoEditing/
├── src/
│   ├── Lyrics/              # 原稿用紙スタイルコンポーネント
│   ├── Glitch/              # グリッチエフェクトコンポーネント
│   ├── HelloWorld/          # Remotionサンプル
│   ├── Lyrics.tsx           # 原稿用紙コンポジション
│   ├── GlitchLyrics.tsx     # グリッチコンポジション
│   └── Root.tsx             # ルートコンポーネント
├── assets_raw/              # 生素材（Git LFS管理）
├── assets_derived/          # 編集後の中間ファイル（Git管理外）
├── renders/                 # 最終出力ファイル（Git管理外）
└── cache/                   # キャッシュ（Git管理外）
```

## セットアップ

### 依存関係のインストール

```bash
npm install
```

### LFSファイルの取得（大容量素材がある場合）

```bash
git lfs pull
```

## コマンド

### プレビュー起動

```bash
npm run dev
```

ブラウザで http://localhost:3002 を開き、サイドバーから以下のコンポジションを選択：
- `Lyrics` - 原稿用紙スタイル
- `GlitchLyrics` - グリッチエフェクト

### ビデオレンダリング

```bash
# 特定のコンポジションをレンダリング
npx remotion render Lyrics output-lyrics.mp4
npx remotion render GlitchLyrics output-glitch.mp4
```

### Remotionアップグレード

```bash
npx remotion upgrade
```

## 歌詞データの編集

歌詞とタイミングは以下のファイルで管理：

- **原稿用紙スタイル**: `src/Lyrics/lyricsData.ts`
- **グリッチスタイル**: `src/Glitch/glitchLyricsData.ts`

各行の設定：
```typescript
{
  text: "歌詞テキスト",
  startFrame: 0,    // 表示開始フレーム（30fps）
  endFrame: 120,    // 消滅完了フレーム
  x: 100,           // X座標（自動計算）
  y: 200            // Y座標（自動計算）
}
```

## Git管理ルール

### 大容量ファイル管理（Git LFS）

以下の拡張子は自動的にGit LFSで管理されます：

- **動画素材**: `*.mov`, `*.mp4`, `*.avi`, `*.mxf`, `*.r3d`
- **音声素材**: `*.wav`, `*.aif`, `*.aiff`, `*.flac`
- **高解像度画像**: `*.exr`, `*.dpx`, `*.tif`, `*.tiff`

### ファイル配置ルール

- **生素材** → `assets_raw/`（Git LFS管理）
- **編集後の中間ファイル** → `assets_derived/`（Git管理外）
- **レンダー出力** → `renders/`（Git管理外）
- **キャッシュ** → `cache/`（Git管理外）

### 運用ルール

- **100MB超のファイル**は必ずLFS追跡すること（pre-commitフックで自動チェック）
- 派生物やレンダーは `.gitignore` で除外済み
- リモートは二重化：origin（GitHub）/ backup（ローカルbare）

## リモート

- **origin**: GitHub（private）- https://github.com/hyakka87/AIVideoEditing.git
- **backup**: ローカルバックアップ（~/git-repos/AIVideoEditing.git）

## Remotionドキュメント

Remotionの詳細は[公式ドキュメント](https://www.remotion.dev/docs/the-fundamentals)を参照してください。

## サポート

- Remotion: [Discord](https://discord.gg/6VzzNDwUwV)
- Issue: [GitHub Issues](https://github.com/remotion-dev/remotion/issues/new)

## ライセンス

Remotionの一部機能には企業ライセンスが必要です。詳細は[ライセンス条項](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md)を参照してください。
