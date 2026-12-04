import type { ItemFormValues } from '@/components/ItemForm';

export type ItemFormErrors = Partial<Record<keyof ItemFormValues, string>>;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalizedNumber(raw: string): number {
  const normalized = raw.replace(/\s+/g, '').replace(',', '.');
  if (!normalized) return Number.NaN;
  return Number(normalized);
}

export function isValidIsoDate(dateStr: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

export function validateItem(
  values: ItemFormValues,
  todayIso: string = getTodayIsoDate()
): ItemFormErrors {
  const errors: ItemFormErrors = {};
  const currentYear = Number(todayIso.slice(0, 4)) || new Date().getFullYear();

  if (!values.title.trim()) {
    errors.title = 'Title is required.';
  }

  if (values.creator.length > 0 && !values.creator.trim()) {
    errors.creator = 'Creator cannot be only spaces.';
  }

  const trimmedBarcode = values.barcode.trim();
  if (!trimmedBarcode) {
    errors.barcode = 'Barcode is required.';
  } else if (trimmedBarcode.length < 4) {
    errors.barcode = 'Barcode must be at least 4 characters.';
  }

  if (!values.category) {
    errors.category = 'Please choose a category.';
  }

  if (values.year.trim()) {
    const parsedYear = parseLocalizedNumber(values.year);
    if (Number.isNaN(parsedYear) || !Number.isInteger(parsedYear)) {
      errors.year = 'Enter a valid whole year.';
    } else if (parsedYear < 0) {
      errors.year = 'Year cannot be negative.';
    } else if (parsedYear > currentYear) {
      errors.year = `Year cannot be after ${currentYear}.`;
    }
  }

  if (values.addNotes && !values.notes.trim()) {
    errors.notes = 'Enter notes or turn off Add notes.';
  }

  return errors;
}