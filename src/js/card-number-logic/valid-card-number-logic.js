export function isValidCardNumber(value, options = { useLuhn: true }) {
  const sanitized = value.replace(/\D/g, "");

  if (sanitized.length < 16 || sanitized.length > 19) return false;

  if (!options.useLuhn) return true; // тестовый режим, пропускаем Luhn

  let sum = 0;
  let shouldDouble = false;

  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized[i], 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}
