import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import NdbRenewalPage from './page';

describe('/ndb-renewal ページ', () => {
  beforeEach(() => {
    render(<NdbRenewalPage />);
  });

  it('ページコンポーネントが描画できる', () => {
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('ヒーローの見出しが表示される', () => {
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('お客様と共に');
  });

  it('サービス3件が表示される', () => {
    expect(screen.getByText('開発・導入サービス')).toBeInTheDocument();
    expect(screen.getByText('オンサイトサービス')).toBeInTheDocument();
    expect(screen.getByText('コンサルテーションサービス')).toBeInTheDocument();
  });

  it('採用向けセクションが表示される', () => {
    expect(
      screen.getByRole('heading', { name: /エンジニアとして成長できる環境/ }),
    ).toBeInTheDocument();
  });

  it('お問い合わせ導線が表示される', () => {
    expect(
      screen.getByRole('link', { name: /お問い合わせフォームへ/ }),
    ).toBeInTheDocument();
  });
});
