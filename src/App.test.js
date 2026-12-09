import React from 'react';
import { expect, rs, test } from '@rstest/core';
import { render } from '@testing-library/react';
import App from './App';

rs.mock('@fullpage/react-fullpage', () => ({
  default: ({ render }) => render({ state: {}, fullpageApi: {} }),
}));

test('renders the property tax application', () => {
  const { getByText } = render(<App />);
  expect(getByText('Enter your address to find out.')).toBeTruthy();
});
