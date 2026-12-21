/**
 * @format
 */

import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('react-native-keyboard-controller', () => ({
  KeyboardProvider: 'KeyboardProvider',
}));

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: 'SafeAreaProvider',
  useSafeAreaInsets: () => ({ top: 47, bottom: 34, left: 0, right: 0 }),
}));

test('launches with the GarageGo brand and tagline', async () => {
  let app!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    app = ReactTestRenderer.create(<App />);
  });

  const copy = app.root.findAllByType(Text).map(node => node.props.children);
  expect(copy).toEqual(['GarageGo', 'Your car, our care']);

  await ReactTestRenderer.act(() => app.unmount());
});
