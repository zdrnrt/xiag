import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './index';

// TODO: Данный тест перенести в отдельный компонент footer
test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/All right reserved/i);
  expect(linkElement).toBeInTheDocument();
});
