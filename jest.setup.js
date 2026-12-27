// Mocks for native modules causing crashes in tests
jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);
jest.mock('react-native-gesture-handler', () => ({}));
jest.mock('react-native-screens', () => {
  const RealComponent = jest.requireActual('react-native');
  return {
    ...RealComponent,
    Screen: 'Screen',
    ScreenContainer: 'ScreenContainer',
  };
});
jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
    }),
  };
});
