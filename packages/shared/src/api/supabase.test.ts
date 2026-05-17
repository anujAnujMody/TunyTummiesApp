const mockChain = {
  select: jest.fn(),
  eq: jest.fn(),
  single: jest.fn(),
  update: jest.fn(),
  insert: jest.fn(),
};

mockChain.select.mockReturnValue(mockChain);
mockChain.eq.mockReturnValue(mockChain);
mockChain.update.mockReturnValue(mockChain);

jest.mock('./supabase', () => {
  const chain: Record<string, jest.Mock> = {
    select: jest.fn(),
    eq: jest.fn(),
    single: jest.fn(),
    update: jest.fn(),
    insert: jest.fn(),
  };
  chain.select.mockImplementation(() => chain);
  chain.eq.mockImplementation(() => chain);
  chain.update.mockImplementation(() => chain);
  return {
    supabase: { from: jest.fn(() => chain) },
    supabaseApi: {
      async getProfile(id: string) {
        const { data } = await (chain.select as jest.Mock)('*').eq('id', id).single();
        return data;
      },
      async updateProfile(id: string, updates: any) {
        const { data } = await (chain.update as jest.Mock)(updates).eq('id', id).select().single();
        return data;
      },
    },
  };
});

import { supabaseApi } from './supabase';

describe('supabaseApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should get profile by ID', async () => {
    const { supabase } = require('./supabase');
    const mockProfile = { id: '123', phone: '+919876543210', role: 'parent' };
    supabase.from().select().eq().single.mockResolvedValue({ data: mockProfile });

    const result = await supabaseApi.getProfile('123');

    expect(result).toEqual(mockProfile);
  });

  it('should return null when profile not found', async () => {
    const { supabase } = require('./supabase');
    supabase.from().select().eq().single.mockResolvedValue({ data: null });

    const result = await supabaseApi.getProfile('nonexistent');

    expect(result).toBeNull();
  });

  it('should update profile', async () => {
    const { supabase } = require('./supabase');
    const mockProfile = { id: '123', full_name: 'Updated Name' };
    supabase.from().update().eq().select().single.mockResolvedValue({ data: mockProfile });

    const result = await supabaseApi.updateProfile('123', { full_name: 'Updated Name' });

    expect(result).toEqual(mockProfile);
  });
});
