import { render } from '@testing-library/react-native';
import { SplashScreen } from './SplashScreen';

jest.useFakeTimers();

describe('SplashScreen', () => {
  it('renders logo and tagline', () => {
    const { getByText } = render(<SplashScreen />);
    expect(getByText('Tiny Tummies')).toBeTruthy();
    expect(getByText('Healthy meals for happy tummies')).toBeTruthy();
  });

  it('renders welcome text', () => {
    const { getByText } = render(<SplashScreen />);
    expect(getByText('Welcome to Tiny Tummies!')).toBeTruthy();
  });
});
