/**
 * Extract user-friendly error messages from API errors
 */
export const getErrorMessage = (error) => {
  // Handle validation errors (422)
  if (error.response?.status === 422 && error.response?.data?.errors) {
    const errors = error.response.data.errors;
    if (Array.isArray(errors)) {
      const messages = errors.map((err) => {
        const field = err.path?.join('.') || 'field';
        // Make field names more readable
        const readableField = field
          .replace(/([A-Z])/g, ' $1')
          .replace(/^./, (str) => str.toUpperCase())
          .trim();
        return `${readableField}: ${err.message}`;
      });
      return messages.join('\n');
    }
  }

  // Handle other error responses
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  // Handle network errors
  if (error.message === 'Network Error') {
    return 'Unable to connect to server. Please check your connection.';
  }

  // Default error message
  return error.message || 'An unexpected error occurred';
};

/**
 * Format validation errors for display
 */
export const formatValidationErrors = (errors) => {
  if (!Array.isArray(errors)) return null;
  
  return errors.map((err) => {
    const field = err.path?.join('.') || 'field';
    return {
      field,
      message: err.message,
    };
  });
};
