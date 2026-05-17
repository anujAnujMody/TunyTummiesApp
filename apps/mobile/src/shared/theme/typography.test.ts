import { typography } from './typography';

describe('typography', () => {
  it('should have display size 32', () => {
    expect(typography.sizes.display).toBe(32);
  });

  it('should have body size 16', () => {
    expect(typography.sizes.body).toBe(16);
  });

  it('should have bold weight 700', () => {
    expect(typography.weights.bold).toBe('700');
  });
});
