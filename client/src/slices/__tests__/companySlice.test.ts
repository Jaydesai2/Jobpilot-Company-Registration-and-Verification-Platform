import { describe, it, expect } from 'vitest';
import companySlice, { 
  fetchCompanyProfile, 
  updateCompanyProfile, 
  registerCompany,
  uploadCompanyLogo,
  uploadCompanyBanner 
} from '../companySlice';

describe('companySlice', () => {
  const initialState = {
    company: null,
    isLoading: false,
    error: null,
    registrationStep: 1,
    isRegistrationComplete: false,
  };

  const mockCompany = {
    id: 1,
    owner_id: 1,
    company_name: 'Test Company',
    address: '123 Test St',
    city: 'Test City',
    state: 'Test State',
    country: 'Test Country',
    postal_code: '12345',
    website: 'https://testcompany.com',
    logo_url: 'https://example.com/logo.png',
    banner_url: 'https://example.com/banner.png',
    industry: 'Technology',
    founded_date: '2020-01-01',
    description: 'A test company',
    social_links: {},
    created_at: '2023-01-01T00:00:00Z',
    updated_at: '2023-01-01T00:00:00Z',
  };

  it('should return the initial state', () => {
    expect(companySlice(undefined, { type: 'unknown' } as any)).toEqual(initialState);
  });

  it('should handle fetchCompanyProfile.pending', () => {
    const action = { type: fetchCompanyProfile.pending.type };
    const state = companySlice(initialState, action as any);
    expect(state.isLoading).toBe(true);
    expect(state.error).toBe(null);
  });

  it('should handle fetchCompanyProfile.fulfilled', () => {
    const action = {
      type: fetchCompanyProfile.fulfilled.type,
      payload: mockCompany,
    };
    const state = companySlice(initialState, action as any);
    expect(state.company).toEqual(mockCompany);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBe(null);
  });

  it('should handle fetchCompanyProfile.rejected', () => {
    const action = {
      type: fetchCompanyProfile.rejected.type,
      error: { message: 'Failed to fetch company profile' },
    };
    const state = companySlice(initialState, action as any);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBe('Failed to fetch company profile');
  });

  it('should handle registerCompany.fulfilled', () => {
    const action = {
      type: registerCompany.fulfilled.type,
      payload: mockCompany,
    };
    const state = companySlice(initialState, action as any);
    expect(state.company).toEqual(mockCompany);
    expect(state.isRegistrationComplete).toBe(true);
    expect(state.isLoading).toBe(false);
  });

  it('should handle uploadCompanyLogo.fulfilled', () => {
    const stateWithCompany = {
      ...initialState,
      company: mockCompany,
    };
    const action = {
      type: uploadCompanyLogo.fulfilled.type,
      payload: { logo_url: 'https://example.com/new-logo.png' },
    };
    const state = companySlice(stateWithCompany as any, action as any);
    expect(state.company?.logo_url).toBe('https://example.com/new-logo.png');
    expect(state.isLoading).toBe(false);
  });

  it('should handle uploadCompanyBanner.fulfilled', () => {
    const stateWithCompany = {
      ...initialState,
      company: mockCompany,
    };
    const action = {
      type: uploadCompanyBanner.fulfilled.type,
      payload: { banner_url: 'https://example.com/new-banner.png' },
    };
    const state = companySlice(stateWithCompany as any, action as any);
    expect(state.company?.banner_url).toBe('https://example.com/new-banner.png');
    expect(state.isLoading).toBe(false);
  });

  it('should handle setRegistrationStep', () => {
    const action = {
      type: 'company/setRegistrationStep',
      payload: 3,
    };
    const state = companySlice(initialState, action as any);
    expect(state.registrationStep).toBe(3);
  });

  it('should handle nextRegistrationStep', () => {
    const action = { type: 'company/nextRegistrationStep' };
    const state = companySlice(initialState, action as any);
    expect(state.registrationStep).toBe(2);
  });

  it('should handle previousRegistrationStep', () => {
    const stateWithStep = { ...initialState, registrationStep: 3 };
    const action = { type: 'company/previousRegistrationStep' };
    const state = companySlice(stateWithStep as any, action as any);
    expect(state.registrationStep).toBe(2);
  });

  it('should not go below step 1 in previousRegistrationStep', () => {
    const action = { type: 'company/previousRegistrationStep' };
    const state = companySlice(initialState, action as any);
    expect(state.registrationStep).toBe(1);
  });
});
