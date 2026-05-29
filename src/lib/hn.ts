export const HN_REGEX = /^07-\d{2}-\d{6}$/;

export function normalizeHN(input: string): string {
  const trimmed = input.trim();
  if (HN_REGEX.test(trimmed)) return trimmed;

  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10 && digits.startsWith('07')) {
    return `07-${digits.slice(2, 4)}-${digits.slice(4, 10)}`;
  }

  return trimmed;
}

export function isValidHN(input: string): boolean {
  return HN_REGEX.test(normalizeHN(input));
}

export function hnHelpText(): string {
  return 'HN ต้องเป็นรูปแบบ 07-XX-XXXXXX เช่น 07-12-345678 และจะถูกบันทึกเป็น Text ใน Google Sheet';
}
