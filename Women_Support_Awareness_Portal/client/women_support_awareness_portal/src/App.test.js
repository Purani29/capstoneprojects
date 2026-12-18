import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portal home page', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /women support and awareness portal/i })
  ).toBeInTheDocument();
});

test('redirects a protected dashboard route to admin login without a token', () => {
  sessionStorage.clear();
  window.history.pushState({}, '', '/dashboard');

  render(<App />);

  expect(screen.getByRole('heading', { name: /admin login/i })).toBeInTheDocument();
});
