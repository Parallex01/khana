export function isValidPhone(phone: string) { return /^[0-9+()\s-]{8,}$/.test(phone.trim()); }
export function required(value: string) { return value.trim().length > 0; }
