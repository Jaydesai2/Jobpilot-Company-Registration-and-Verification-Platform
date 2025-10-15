import React from 'react';
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Box,
  Typography,
} from '@mui/material';
import { Controller, Control, FieldErrors } from 'react-hook-form';

interface MuiFormFieldProps {
  name: string;
  control: Control<any>;
  errors: FieldErrors;
  label: string;
  type?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  disabled?: boolean;
}

const MuiFormField: React.FC<MuiFormFieldProps> = ({
  name,
  control,
  errors,
  label,
  type = 'text',
  required = false,
  options = [],
  multiline = false,
  rows = 1,
  placeholder,
  disabled = false,
}) => {
  const error = errors[name];
  const errorMessage = error?.message as string;

  if (type === 'select' && options.length > 0) {
    return (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <FormControl fullWidth error={!!error} disabled={disabled}>
            <InputLabel>{label}</InputLabel>
            <Select
              {...field}
              label={label}
              value={field.value || ''}
            >
              {options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
            {errorMessage && (
              <Typography variant="caption" color="error" sx={{ mt: 0.5 }}>
                {errorMessage}
              </Typography>
            )}
          </FormControl>
        )}
      />
    );
  }

  if (type === 'checkbox') {
    return (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={
              <Checkbox
                {...field}
                checked={field.value || false}
                color="primary"
              />
            }
            label={label}
          />
        )}
      />
    );
  }

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <TextField
          {...field}
          fullWidth
          label={label}
          type={type}
          required={required}
          error={!!error}
          helperText={errorMessage}
          multiline={multiline}
          rows={rows}
          placeholder={placeholder}
          disabled={disabled}
          variant="outlined"
          sx={{ mb: 2 }}
        />
      )}
    />
  );
};

export default MuiFormField;
