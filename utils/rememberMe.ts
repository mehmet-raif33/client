/**
 * Remember Me Functionality
 * Securely stores user session preference
 */

const REMEMBER_ME_KEY = 'nexus_remember_me';
const REMEMBER_ME_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 days

export interface RememberMeData {
  email: string;
  rememberUntil: number;
}

/**
 * Set remember me preference
 */
export function setRememberMe(email: string): void {
  const data: RememberMeData = {
    email,
    rememberUntil: Date.now() + REMEMBER_ME_DURATION,
  };
  
  try {
    localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to set remember me:', error);
  }
}

/**
 * Get remembered email if still valid
 */
export function getRememberedEmail(): string | null {
  try {
    const stored = localStorage.getItem(REMEMBER_ME_KEY);
    if (!stored) return null;

    const data: RememberMeData = JSON.parse(stored);
    
    // Check if expired
    if (Date.now() > data.rememberUntil) {
      clearRememberMe();
      return null;
    }

    return data.email;
  } catch (error) {
    console.warn('Failed to get remember me:', error);
    return null;
  }
}

/**
 * Clear remember me data
 */
export function clearRememberMe(): void {
  try {
    localStorage.removeItem(REMEMBER_ME_KEY);
  } catch (error) {
    console.warn('Failed to clear remember me:', error);
  }
}

/**
 * Check if user wants to be remembered
 */
export function hasRememberMe(): boolean {
  const email = getRememberedEmail();
  return email !== null;
}

