import type { ValidationResult } from '@shared/utils/validators/types.ts';
import { theme } from '@providers/theme.ts';

const WARNING_COLOR = theme.colors.text_warning;
const SUCCESS_COLOR = theme.colors.status_online;

const EMPTY_VALIDATION_RESULT: ValidationResult = {
  valid: false,
  message: '',
  color: '',
};

type UsernameTakenChecker = (username: string) => Promise<boolean>;

const get_normalized_username = (username: string) =>
  username.trim().toLowerCase();

const validate_username_format = (username: string): ValidationResult => {
  if (typeof username !== 'string') {
    return {
      valid: false,
      message: 'invalid input',
      color: WARNING_COLOR,
      server_message: 'Username must be a string',
    };
  }

  const normalized_username = get_normalized_username(username);

  if (normalized_username.length === 0) {
    return EMPTY_VALIDATION_RESULT;
  }

  if (normalized_username.length < 3) {
    return {
      valid: false,
      message: 'too short',
      color: WARNING_COLOR,
      server_message: 'Username must be at least 3 characters',
    };
  }

  if (normalized_username.length >= 16) {
    return {
      valid: false,
      message: 'too long',
      color: WARNING_COLOR,
      server_message: 'Username must be fewer than 16 characters',
    };
  }

  if (!/^[a-z0-9]+$/.test(normalized_username)) {
    return {
      valid: false,
      message: 'letters and numbers only',
      color: WARNING_COLOR,
      server_message: 'Username may only contain letters and numbers',
    };
  }

  return {
    valid: true,
    message: '',
    color: '',
  };
};

export const validate_username = (
  username: string,
): ValidationResult => {
  const format_validation = validate_username_format(username);

  if (!format_validation.valid && format_validation.message) {
    return format_validation;
  }

  const normalized_username = get_normalized_username(username);

  if (normalized_username.length === 0) {
    return EMPTY_VALIDATION_RESULT;
  }

  return {
    valid: true,
    message: 'valid',
    color: SUCCESS_COLOR,
  };
};

export const validate_username_async = async (
  username: string,
  username_taken_checker: UsernameTakenChecker,
): Promise<ValidationResult> => {
  const format_validation = validate_username_format(username);

  if (!format_validation.valid) {
    return format_validation;
  }

  const normalized_username = get_normalized_username(username);
  const is_taken = await username_taken_checker(normalized_username);

  if (is_taken) {
    return {
      valid: false,
      message: 'already taken',
      color: WARNING_COLOR,
      server_message: 'Username is already taken',
    };
  }

  return {
    valid: true,
    message: 'valid',
    color: SUCCESS_COLOR,
  };
};
