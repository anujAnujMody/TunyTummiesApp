import { useAuthStore } from './authStore';

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.setState({
      profile: null,
      isLoading: false,
      error: null,
    });
  });

  it('should have initial null profile', () => {
    const state = useAuthStore.getState();
    expect(state.profile).toBeNull();
  });

  it('should set profile', () => {
    const mockProfile = { id: '123', phone: '+919876543210', role: 'parent' };
    useAuthStore.getState().setProfile(mockProfile);
    expect(useAuthStore.getState().profile).toEqual(mockProfile);
  });

  it('should set loading state', () => {
    useAuthStore.getState().setLoading(true);
    expect(useAuthStore.getState().isLoading).toBe(true);
  });

  it('should set error', () => {
    useAuthStore.getState().setError('Something went wrong');
    expect(useAuthStore.getState().error).toBe('Something went wrong');
  });

  it('should clear error when setting profile', () => {
    useAuthStore.getState().setError('Error');
    useAuthStore.getState().setProfile({ id: '123', phone: '+91', role: 'parent' });
    expect(useAuthStore.getState().error).toBeNull();
  });

  it('should sign out and clear state', () => {
    useAuthStore.getState().setProfile({ id: '123', phone: '+91', role: 'parent' });
    useAuthStore.getState().setError('Error');
    useAuthStore.getState().signOut();
    const state = useAuthStore.getState();
    expect(state.profile).toBeNull();
    expect(state.error).toBeNull();
  });
});
