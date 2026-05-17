import { render } from '@testing-library/react-native';
import { ParentGuard } from './ParentGuard';

jest.mock('expo-router', () => ({
  Redirect: ({ href }: { href: string }) => {
    const { Text } = require('react-native');
    return <Text>Redirect to {href}</Text>;
  },
  Slot: () => {
    const { Text } = require('react-native');
    return <Text>Slot</Text>;
  },
}));

jest.mock('../store/authStore', () => ({
  useAuthStore: jest.fn(),
}));

describe('ParentGuard', () => {
  it('redirects to login when not authenticated', () => {
    const { useAuthStore } = require('../store/authStore');
    useAuthStore.mockReturnValue({ profile: null, isLoading: false });

    const { getByText } = render(<ParentGuard />);
    expect(getByText('Redirect to /(auth)/login')).toBeTruthy();
  });

  it('redirects to login when role is not parent', () => {
    const { useAuthStore } = require('../store/authStore');
    useAuthStore.mockReturnValue({ profile: { id: '123', role: 'admin' }, isLoading: false });

    const { getByText } = render(<ParentGuard />);
    expect(getByText('Redirect to /(auth)/login')).toBeTruthy();
  });

  it('renders children when authenticated parent', () => {
    const { useAuthStore } = require('../store/authStore');
    useAuthStore.mockReturnValue({ profile: { id: '123', role: 'parent' }, isLoading: false });

    const { getByText } = render(<ParentGuard />);
    expect(getByText('Slot')).toBeTruthy();
  });

  it('shows loading when isLoading is true', () => {
    const { useAuthStore } = require('../store/authStore');
    useAuthStore.mockReturnValue({ profile: null, isLoading: true });

    const { getByText } = render(<ParentGuard />);
    expect(getByText('Loading...')).toBeTruthy();
  });
});
