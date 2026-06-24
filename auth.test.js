// Unit Tests using Jest
import { validateLogin, authenticate } from './auth.js';

describe('Authentication', () => {
  describe('validateLogin', () => {
    test('should return true for valid credentials', () => {
      const result = validateLogin({ email: 'test@example.com', password: 'password123' });
      expect(result).toBe(true);
    });

    test('should return false for missing email', () => {
      const result = validateLogin({ email: '', password: 'password123' });
      expect(result).toBe(false);
    });

    test('should return false for missing password', () => {
      const result = validateLogin({ email: 'test@example.com', password: '' });
      expect(result).toBe(false);
    });

    test('should return false for invalid email format', () => {
      const result = validateLogin({ email: 'invalid-email', password: 'password123' });
      expect(result).toBe(false);
    });

    test('should return false for short password', () => {
      const result = validateLogin({ email: 'test@example.com', password: 'short' });
      expect(result).toBe(false);
    });
  });

  describe('authenticate', () => {
    test('should authenticate valid user', () => {
      const result = authenticate('test@example.com', 'password123');
      expect(result).toBe(true);
    });
  });
});
