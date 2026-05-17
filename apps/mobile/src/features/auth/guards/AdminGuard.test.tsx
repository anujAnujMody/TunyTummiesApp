import { render } from '@testing-library/react-native';
import { AdminGuard } from './AdminGuard';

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

describe('AdminGuard', () => {
  it('redirects to login when not authenticated', () => {
    const { useAuthStore } = require('../store/authStore');
    useAuthStore.mockReturnValue({ profile: null, isLoading: false });

    const { getByText } = render(<AdminGuard />);
    expect(getByText('Redirect to /(auth)/login')).toBeTruthy();
  });

  it('redirects to login when role is not admin', () => {
    const { useAuthStore } = require('../store/authStore');
    useAuthStore.mockReturnValue({ profile: { id: '123', role: 'parent' }, isLoading: false });

    const { getByText } = render(<AdminGuard />);
    expect(getByText('Redirect to /(auth)/login')).toBeTruthy();
  });

  it('renders children when authenticated admin', () => {
    const { useAuthStore } = require('../store/authStore');
    useAuthStore.mockReturnValue({ profile: { id: '123', role: 'admin' }, isLoading: false });

    const { getByText } = render(<AdminGuard />);
    expect(getByText('Slot')).toBeTruthy();
  });
});
