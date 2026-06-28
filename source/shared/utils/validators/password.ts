import type { ValidationResult } from '@shared/utils/validators/types.ts';
import { theme } from '@providers/theme.ts';

const WARNING_COLOR = theme.colors.text_warning;

const EMPTY_VALIDATION_RESULT: ValidationResult = {
  valid: false,
  message: '',
  color: '',
};

export const validate_password = (
  password: string,
): ValidationResult => {
  if (typeof password !== 'string') {
    return {
      valid: false,
      message: 'invalid input',
      color: WARNING_COLOR,
      server_message: 'Password must be a string',
    };
  }

  if (password.length === 0) {
    return EMPTY_VALIDATION_RESULT;
  }

  if (password.length < 7) {
    return {
      valid: false,
      message: 'min 7 chars',
      color: WARNING_COLOR,
      server_message: 'Password must be at least 7 characters',
    };
  }

  if (!/[A-Z]/.test(password)) {
    return {
      valid: false,
      message: 'need uppercase',
      color: WARNING_COLOR,
      server_message: 'Password must contain at least one uppercase letter',
    };
  }

  if (!/[a-z]/.test(password)) {
    return {
      valid: false,
      message: 'need lowercase',
      color: WARNING_COLOR,
      server_message: 'Password must contain at least one lowercase letter',
    };
  }

  if (!/[0-9]/.test(password)) {
    return {
      valid: false,
      message: 'need number',
      color: WARNING_COLOR,
      server_message: 'Password must contain at least one number',
    };
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return {
      valid: false,
      message: 'need symbol',
      color: WARNING_COLOR,
      server_message: 'Password must contain at least one special character',
    };
  }

  return {
    valid: true,
    message: '',
    color: '',
  };
};

export const validate_confirm_password = (
  password: string,
  confirm_password: string,
): ValidationResult => {
  if (confirm_password.length === 0) {
    return EMPTY_VALIDATION_RESULT;
  }

  if (!validate_password(password).valid) {
    return EMPTY_VALIDATION_RESULT;
  }

  if (password !== confirm_password) {
    return {
      valid: false,
      message: "doesn't match",
      color: WARNING_COLOR,
    };
  }

  return {
    valid: true,
    message: '',
    color: '',
  };
};
