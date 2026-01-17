/**
 * Bangla Digit Utilities
 * Functions to convert between English and Bangla digits
 */

const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const englishDigits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Converts English number/string to Bangla digits
 * @param number - Input number or string
 * @returns String with Bangla digits
 */
export function toBanglaDigits(number: number | string): string {
  if (number === null || number === undefined) return "";
  const str = number.toString();
  return str.replace(/[0-9]/g, (w) => banglaDigits[+w]);
}

/**
 * Converts Bangla string to English number string
 * @param str - Input string with Bangla digits
 * @returns String with English digits
 */
export function toEnglishDigits(str: string): string {
  if (!str) return "";
  return str.replace(/[০-৯]/g, (w) => englishDigits[banglaDigits.indexOf(w)]);
}

/**
 * Formats a number with commas and converts to Bangla digits
 * Example: 1234567 -> ১২,৩৪,৫৬৭ (Indian numbering system) or standard comma?
 * Using standard Intl formatting for 'bn-BD'
 */
export function formatBanglaNumber(number: number): string {
  try {
    return new Intl.NumberFormat("bn-BD").format(number);
  } catch (e) {
    // Fallback if Intl not supported or error
    return toBanglaDigits(number);
  }
}
