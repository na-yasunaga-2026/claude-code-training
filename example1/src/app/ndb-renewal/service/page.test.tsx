import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import ServicePage from './page';

describe('/ndb-renewal/service ページ', () => {
  beforeEach(() => {
    render(<ServicePage />);
  });

  it('ページコンポーネントが描画できる', () => {
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('h1 見出しが「サービスメニュー」と表示される', () => {
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('サービスメニュー');
  });

  it('3つのサービス見出しが表示される', () => {
    expect(screen.getByText('情報システムの開発・導入サービス')).toBeInTheDocument();
    expect(screen.getByText(/オンサイトサービス/)).toBeInTheDocument();
    expect(screen.getByText('コンサルテーションサービス')).toBeInTheDocument();
  });

  it('お問い合わせ導線が表示される', () => {
    expect(
      screen.getByRole('link', { name: /お問い合わせフォームへ/ }),
    ).toBeInTheDocument();
  });

  it('パンくずリストが表示される', () => {
    expect(
      screen.getByRole('navigation', { name: 'パンくずリスト' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'ホーム' })).toBeInTheDocument();
  });
});
