/// <reference types="vitest" />
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, createTestStore } from '../../test-utils';
import DashboardPage from '../DashboardPage';

describe('DashboardPage', () => {
  const mockCompany = {
    id: 1,
    company_name: 'Test Company',
    logo_url: 'https://example.com/logo.png',
    banner_url: 'https://example.com/banner.png',
    industry: 'Technology',
    address: '123 Test St',
    city: 'Test City',
    state: 'Test State',
    country: 'Test Country',
    postal_code: '12345',
    website: 'https://testcompany.com',
    description: 'A test company',
    social_links: {
      linkedin: 'https://linkedin.com/company/test',
      twitter: 'https://twitter.com/test',
    },
  };

  const preloadedState = {
    auth: {
      user: {
        id: 1,
        email: 'test@example.com',
        full_name: 'Test User',
        is_mobile_verified: true,
        is_email_verified: true,
      },
      token: 'mock-token',
      isAuthenticated: true,
      isLoading: false,
      error: null,
    },
    company: {
      company: mockCompany,
      isLoading: false,
      error: null,
      registrationStep: 1,
      isRegistrationComplete: true,
    },
  };

  it('renders dashboard with company information', () => {
    const store = createTestStore(preloadedState);
    const { getByText } = render(<DashboardPage />, { store });

    expect(getByText('Bluestock Fintech')).toBeInTheDocument();
    expect(getByText('Profile Completion')).toBeInTheDocument();
    expect(getByText('Verification Status')).toBeInTheDocument();
    expect(getByText('Company Name')).toBeInTheDocument();
  });

  it('displays profile completion percentage', () => {
    const store = createTestStore(preloadedState);
    const { getByText } = render(<DashboardPage />, { store });

    expect(getByText('65%')).toBeInTheDocument();
    expect(getByText('Keep going to complete your profile')).toBeInTheDocument();
  });

  it('shows verification status', () => {
    const store = createTestStore(preloadedState);
    const { getByText } = render(<DashboardPage />, { store });

    expect(getByText('1/2')).toBeInTheDocument();
    expect(getByText('Email verified, mobile pending')).toBeInTheDocument();
  });

  it('displays company name', () => {
    const store = createTestStore(preloadedState);
    const { getByText } = render(<DashboardPage />, { store });

    expect(getByText('Tech Solutions Inc.')).toBeInTheDocument();
  });

  it('shows complete profile section', () => {
    const store = createTestStore(preloadedState);
    const { getByText } = render(<DashboardPage />, { store });

    expect(getByText('Complete Your Profile')).toBeInTheDocument();
    expect(getByText('Missing information:')).toBeInTheDocument();
    expect(getByText('Company Logo')).toBeInTheDocument();
    expect(getByText('Banner Image')).toBeInTheDocument();
    expect(getByText('Social Links')).toBeInTheDocument();
  });

  it('renders complete profile button', () => {
    const store = createTestStore(preloadedState);
    const { getByRole } = render(<DashboardPage />, { store });

    const completeButton = getByRole('button', { name: /complete profile/i });
    expect(completeButton).toBeInTheDocument();
  });
});
