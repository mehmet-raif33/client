/**
 * Advanced Password Validator
 * Provides comprehensive password security checks
 */

export interface PasswordValidationResult {
  isValid: boolean;
  errors: string[];
  strength: 'weak' | 'fair' | 'good' | 'strong' | 'very-strong';
  score: number; // 0-100
}

// Common passwords to block
const COMMON_PASSWORDS = [
  'password', '12345678', 'qwerty', '123456789', '12345',
  'password123', 'admin', 'letmein', 'welcome', 'monkey',
  'dragon', 'master', 'sunshine', 'princess', 'football',
  '!@#$%^&*', 'abc123', '111111', '123123', 'password1'
];

export function validatePassword(password: string, username?: string, email?: string): PasswordValidationResult {
  const errors: string[] = [];
  let score = 0;

  // 1. Length check
  if (password.length < 8) {
    errors.push('Şifre en az 8 karakter olmalı');
  } else if (password.length >= 8) {
    score += 20;
  }

  if (password.length >= 12) {
    score += 10;
  }

  if (password.length >= 16) {
    score += 10;
  }

  // 2. Lowercase check
  if (!/[a-z]/.test(password)) {
    errors.push('En az bir küçük harf içermeli');
  } else {
    score += 10;
  }

  // 3. Uppercase check
  if (!/[A-Z]/.test(password)) {
    errors.push('En az bir büyük harf içermeli');
  } else {
    score += 15;
  }

  // 4. Number check
  if (!/\d/.test(password)) {
    errors.push('En az bir rakam içermeli');
  } else {
    score += 15;
  }

  // 5. Special character check
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('En az bir özel karakter içermeli (!@#$%^&* vb.)');
  } else {
    score += 20;
  }

  // 6. Common password check
  if (COMMON_PASSWORDS.includes(password.toLowerCase())) {
    errors.push('Bu şifre çok yaygın kullanılıyor, daha güvenli bir şifre seçin');
    score = Math.max(0, score - 30);
  }

  // 7. Username/Email similarity check
  if (username && password.toLowerCase().includes(username.toLowerCase())) {
    errors.push('Şifre kullanıcı adınızı içeremez');
    score = Math.max(0, score - 20);
  }

  if (email && password.toLowerCase().includes(email.split('@')[0].toLowerCase())) {
    errors.push('Şifre email adresinizi içeremez');
    score = Math.max(0, score - 20);
  }

  // 8. Sequential characters check
  if (/(.)\1{2,}/.test(password)) {
    errors.push('Ardışık tekrarlanan karakterler kullanmayın (örn: aaa, 111)');
    score = Math.max(0, score - 15);
  }

  // 9. Sequential patterns check
  const sequences = [
    '123456', 'abcdef', 'qwerty', 'asdfgh', 'zxcvbn',
    '!@#$%^', '098765', 'fedcba'
  ];
  
  for (const seq of sequences) {
    if (password.toLowerCase().includes(seq)) {
      errors.push('Ardışık karakter dizileri kullanmayın');
      score = Math.max(0, score - 15);
      break;
    }
  }

  // 10. Bonus points for variety
  const uniqueChars = new Set(password).size;
  if (uniqueChars > password.length * 0.7) {
    score += 10; // High character variety
  }

  // Determine strength based on score
  let strength: PasswordValidationResult['strength'];
  if (score < 30) strength = 'weak';
  else if (score < 50) strength = 'fair';
  else if (score < 70) strength = 'good';
  else if (score < 85) strength = 'strong';
  else strength = 'very-strong';

  return {
    isValid: errors.length === 0,
    errors,
    strength,
    score: Math.min(100, score),
  };
}

// Email validation with proper regex
export function validateEmail(email: string): { isValid: boolean; error?: string } {
  // RFC 5322 compliant regex (simplified)
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!email) {
    return { isValid: false, error: 'Email gerekli' };
  }

  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Geçerli bir email adresi girin' };
  }

  // Additional checks
  if (email.length > 254) {
    return { isValid: false, error: 'Email adresi çok uzun' };
  }

  const [localPart, domain] = email.split('@');
  
  if (localPart.length > 64) {
    return { isValid: false, error: 'Email adresi geçersiz' };
  }

  // Check for disposable email domains
  const disposableDomains = [
    'tempmail.com', '10minutemail.com', 'guerrillamail.com',
    'mailinator.com', 'throwaway.email'
  ];

  if (disposableDomains.some(d => domain.toLowerCase().endsWith(d))) {
    return { isValid: false, error: 'Geçici email adresleri kullanılamaz' };
  }

  return { isValid: true };
}

// Username validation
export function validateUsername(username: string): { isValid: boolean; error?: string } {
  if (!username) {
    return { isValid: false, error: 'Kullanıcı adı gerekli' };
  }

  if (username.length < 3) {
    return { isValid: false, error: 'En az 3 karakter olmalı' };
  }

  if (username.length > 20) {
    return { isValid: false, error: 'En fazla 20 karakter olabilir' };
  }

  // Only alphanumeric and underscore
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return { isValid: false, error: 'Sadece harf, sayı ve alt çizgi kullanın' };
  }

  // Must start with a letter
  if (!/^[a-zA-Z]/.test(username)) {
    return { isValid: false, error: 'Kullanıcı adı bir harfle başlamalı' };
  }

  // Reserved usernames
  const reserved = [
    'admin', 'root', 'system', 'moderator', 'support',
    'help', 'api', 'www', 'mail', 'ftp', 'test', 'null',
    'undefined', 'nexus', 'official'
  ];

  if (reserved.includes(username.toLowerCase())) {
    return { isValid: false, error: 'Bu kullanıcı adı kullanılamaz' };
  }

  return { isValid: true };
}

