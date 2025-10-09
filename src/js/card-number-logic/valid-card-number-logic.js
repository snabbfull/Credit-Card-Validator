export function isValidCardNumber(value, options = { useLuhn: true }) {
  if (!value || typeof value !== "string") return false;

  const sanitized = value.replace(/\D/g, "");
  if (sanitized.length < 13 || sanitized.length > 19) return false;

  if (!options.useLuhn) return true; // тестовый режим

  let sum = 0;
  let shouldDouble = false;

  // Алгоритм Луна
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
