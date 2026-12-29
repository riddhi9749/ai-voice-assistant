const MAX_PASSWORD_BYTES = 72;

export const emailRules = {
  required: 'Enter your email address',
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Enter a valid email address, like name@example.com',
  },
};

export const newPasswordRules = {
  required: 'Create a password',
  minLength: { value: 8, message: 'Use at least 8 characters' },
  validate: {
    strength: (value) => (/[A-Za-z]/.test(value) && /\d/.test(value)) || 'Use at least one letter and one number',
    size: (value) => new TextEncoder().encode(value).length <= MAX_PASSWORD_BYTES || 'Use a shorter password',
  },
};
