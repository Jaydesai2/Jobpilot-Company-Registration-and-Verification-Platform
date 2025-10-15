import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { companyAPI, uploadAPI } from '../services/api';

// Types
interface Company {
  id: number;
  owner_id: number;
  company_name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  website?: string;
  logo_url?: string;
  banner_url?: string;
  industry: string;
  founded_date?: string;
  description?: string;
  social_links?: any;
  created_at: string;
  updated_at: string;
}

interface CompanyState {
  company: Company | null;
  isLoading: boolean;
  error: string | null;
  registrationStep: number;
  isRegistrationComplete: boolean;
}

// Initial state
const initialState: CompanyState = {
  company: null,
  isLoading: false,
  error: null,
  registrationStep: 1,
  isRegistrationComplete: false,
};

// Async thunks
export const fetchCompanyProfile = createAsyncThunk(
  'company/fetchProfile',
  async () => {
    const response = await companyAPI.getProfile();
    return response.data;
  }
);

export const updateCompanyProfile = createAsyncThunk(
  'company/updateProfile',
  async (profileData: Partial<Company>) => {
    const response = await companyAPI.updateProfile(profileData);
    return response.data;
  }
);

export const registerCompany = createAsyncThunk(
  'company/register',
  async (companyData: Partial<Company>) => {
    const response = await companyAPI.registerCompany(companyData);
    return response.data;
  }
);

export const uploadCompanyLogo = createAsyncThunk(
  'company/uploadLogo',
  async (file: File) => {
    const response = await uploadAPI.uploadLogo(file);
    return response.data;
  }
);

export const uploadCompanyBanner = createAsyncThunk(
  'company/uploadBanner',
  async (file: File) => {
    const response = await uploadAPI.uploadBanner(file);
    return response.data;
  }
);


// Company slice
const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setRegistrationStep: (state, action: PayloadAction<number>) => {
      state.registrationStep = action.payload;
    },
    nextRegistrationStep: (state) => {
      state.registrationStep += 1;
    },
    previousRegistrationStep: (state) => {
      state.registrationStep = Math.max(1, state.registrationStep - 1);
    },
    setRegistrationComplete: (state, action: PayloadAction<boolean>) => {
      state.isRegistrationComplete = action.payload;
    },
    updateCompanyData: (state, action: PayloadAction<Partial<Company>>) => {
      if (state.company) {
        state.company = { ...state.company, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch company profile
    builder
      .addCase(fetchCompanyProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCompanyProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.company = action.payload;
        state.error = null;
      })
      .addCase(fetchCompanyProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch company profile';
      });

    // Update company profile
    builder
      .addCase(updateCompanyProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateCompanyProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.company = action.payload;
        state.error = null;
      })
      .addCase(updateCompanyProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to update company profile';
      });

    // Register company
    builder
      .addCase(registerCompany.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerCompany.fulfilled, (state, action) => {
        state.isLoading = false;
        state.company = action.payload;
        state.isRegistrationComplete = true;
        state.error = null;
      })
      .addCase(registerCompany.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to register company';
      });

    // Upload company logo
    builder
      .addCase(uploadCompanyLogo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(uploadCompanyLogo.fulfilled, (state, action) => {
        state.isLoading = false;
        if (state.company) {
          state.company.logo_url = action.payload.logo_url;
        }
        state.error = null;
      })
      .addCase(uploadCompanyLogo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to upload logo';
      });

    // Upload company banner
    builder
      .addCase(uploadCompanyBanner.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(uploadCompanyBanner.fulfilled, (state, action) => {
        state.isLoading = false;
        if (state.company) {
          state.company.banner_url = action.payload.banner_url;
        }
        state.error = null;
      })
      .addCase(uploadCompanyBanner.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to upload banner';
      });
  },
});

export const {
  clearError,
  setRegistrationStep,
  nextRegistrationStep,
  previousRegistrationStep,
  setRegistrationComplete,
  updateCompanyData,
} = companySlice.actions;

export default companySlice.reducer;
