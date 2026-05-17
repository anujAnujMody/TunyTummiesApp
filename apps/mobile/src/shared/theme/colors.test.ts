import { colors } from './colors';

describe('colors', () => {
  it('should have primary green', () => {
    expect(colors.primary).toBe('#4A7C23');
  });

  it('should have cream background', () => {
    expect(colors.background).toBe('#FFFDF5');
  });

  it('should have text dark', () => {
    expect(colors.textDark).toBe('#1A2E05');
  });
});
