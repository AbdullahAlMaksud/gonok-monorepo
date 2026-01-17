/**
 * Math Utilities for Calculator
 * Helper functions for precise arithmetic and formatting
 */

/**
 * Evaluates a mathematical expression safely
 * Supports basic operators: +, -, *, /
 * @param expression - String expression (e.g., "2+2")
 * @returns Result number or NaN
 */
export function evaluateExpression(expression: string): number {
  try {
    // Basic sanitization
    const sanitized = expression.replace(/[^0-9+\-*/().]/g, "");
    if (!sanitized) return 0;

    // Using Function constructor for evaluation (safe for offline calc)
    // eslint-disable-next-line
    const result = new Function(`return ${sanitized}`)();

    if (!isFinite(result) || isNaN(result)) return NaN;
    return result;
  } catch (e) {
    return NaN;
  }
}

/**
 * Formats a number to fit calculator display
 * Removes trailing zeros, handles large extensions
 */
export function formatResult(number: number): string {
  if (isNaN(number)) return "Error";
  if (!isFinite(number)) return "Infinity";

  const str = number.toString();
  if (str.length > 12) {
    return number.toPrecision(10);
  }
  return str;
}
