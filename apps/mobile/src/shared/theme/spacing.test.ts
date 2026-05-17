import { spacing } from './spacing';

describe('spacing', () => {
  it('should have xs as 4', () => {
    expect(spacing.xs).toBe(4);
  });

  it('should have lg as 24', () => {
    expect(spacing.lg).toBe(24);
  });
});
