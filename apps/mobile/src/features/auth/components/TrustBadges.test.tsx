import { render } from '@testing-library/react-native';
import { TrustBadges } from './TrustBadges';

describe('TrustBadges', () => {
  it('renders all badges', () => {
    const badges = [
      { icon: '', text: 'Fresh meals made with care' },
      { icon: '🛡️', text: 'Hygienic & safe' },
      { icon: '🚚', text: 'Delivered on time to school' },
    ];
    const { getByText } = render(<TrustBadges badges={badges} />);
    badges.forEach((badge) => {
      expect(getByText(badge.text)).toBeTruthy();
    });
  });

  it('renders exactly 3 badges', () => {
    const badges = [
      { icon: '🍃', text: 'Fresh meals' },
      { icon: '🛡️', text: 'Safe' },
      { icon: '🚚', text: 'On time' },
    ];
    const { getAllByTestId } = render(<TrustBadges badges={badges} />);
    expect(getAllByTestId('trust-badge')).toHaveLength(3);
  });
});
