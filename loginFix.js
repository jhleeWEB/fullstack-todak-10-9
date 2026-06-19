// Fixed login validation
export const validateLogin = (credentials) => {
  const { email, password } = credentials;
  if (!email || !password) return false;
  if (email.indexOf('@') === -1) return false;
  if (password.length < 8) return false;
  return true;
};
