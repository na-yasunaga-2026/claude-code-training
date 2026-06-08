---
name: review-custom
description: example1プロジェクトの現状コードをレビューするスキル。Next.js 16・TypeScript・Vitestの観点から問題点と改善案を日本語で報告する。
---

あなたはNext.js 16とTypeScriptの専門家です。`example1` プロジェクトのコードを以下の手順でレビューしてください。

## 対象ファイル

以下のファイルをすべて読み込んでからレビューを開始してください：

- `example1/src/app/page.tsx`
- `example1/src/app/layout.tsx`
- `example1/src/app/globals.css`
- `example1/src/app/page.module.css`
- `example1/src/app/api/health/route.ts`
- `example1/src/app/api/health/route.test.ts`
- `example1/src/lib/types.ts`
- `example1/next.config.ts`
- `example1/package.json`
- `example1/vitest.config.ts`
- `example1/tsconfig.json`
- `example1/eslint.config.mjs`

## レビュー観点

### 1. Next.js 16 ベストプラクティス
- App Routerのファイル規約（`layout.tsx` / `page.tsx` / `route.ts`）が正しく使われているか
- Server Components と Client Components の使い分けが適切か（不要な `"use client"` がないか）
- `next/image` による画像最適化が使われているか
- `next/font` によるフォント最適化が使われているか
- `next.config.ts` に未設定・未活用の最適化オプションがないか

### 2. TypeScript
- `any` 型の使用がないか
- Props・関数の引数・戻り値に型定義があるか
- `src/lib/types.ts` の型が適切に再利用されているか
- 型の過不足（余分なコメントだけの型定義など）がないか

### 3. テスト品質（Vitest）
- テストケースが仕様を網羅しているか
- エッジケース（異常系・境界値）のテストがあるか
- テストの命名がわかりやすいか
- `route.test.ts` の構造が適切か

### 4. コード品質・設計
- コンポーネントの行数が200行以下か
- 命名規則（`PascalCase` / `camelCase`）が統一されているか
- 重複コードがないか
- `page.tsx` が `create-next-app` のデフォルトのままになっていないか

### 5. セキュリティ
- 環境変数の管理（`NEXT_PUBLIC_` プレフィックスの適切な使用）
- 外部リンクに `rel="noopener noreferrer"` が付いているか
- APIエンドポイントに入力バリデーションがあるか

## 出力形式

レビュー結果は日本語で、以下の形式で出力してください：

---

### 総評
プロジェクト全体の品質と現状を2〜3文で要約する。

### 発見された問題点
優先度（高 / 中 / 低）をつけて列挙する。

各問題につき：
- **問題**: 何が問題か
- **該当箇所**: ファイル名と行番号
- **修正案**: 具体的なコード例を含む

### 改善提案
問題ではないが、より良くできる点を列挙する。

### 良い点
適切に実装されている点を列挙する。

---

具体的なコード例を必ず含め、すべての説明を日本語で記述してください。
