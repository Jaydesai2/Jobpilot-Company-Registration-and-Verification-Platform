import React from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { Controller, Control, FieldErrors } from 'react-hook-form';
import { Box, Typography } from '@mui/material';

interface PhoneInputFieldProps {
  name: string;
  control: Control<any>;
  errors: FieldErrors;
  label?: string;
  required?: boolean;
  disabled?: boolean;
}

const PhoneInputField: React.FC<PhoneInputFieldProps> = ({
  name,
  control,
  errors,
  label,
  required = false,
  disabled = false,
}) => {
  const error = errors[name];
  const errorMessage = error?.message as string;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Box>
          {label && (
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
              {label} {required && '*'}
            </Typography>
          )}
          <PhoneInput
            {...field}
            country="in"
            value={field.value || ''}
            onChange={(value) => field.onChange(value)}
            disabled={disabled}
            inputStyle={{
              width: '100%',
              height: '56px',
              border: error ? '1px solid #ef4444' : '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '16px',
              paddingLeft: '48px',
            }}
            buttonStyle={{
              border: error ? '1px solid #ef4444' : '1px solid #d1d5db',
              borderRight: 'none',
              borderRadius: '8px 0 0 8px',
            }}
            containerStyle={{
              width: '100%',
            }}
          />
          {errorMessage && (
            <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
              {errorMessage}
            </Typography>
          )}
        </Box>
      )}
    />
  );
};

export default PhoneInputField;
