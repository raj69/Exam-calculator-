import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Indian number formatting
export function formatIndianNumber(num: number): string {
  return num.toLocaleString('en-IN');
}

// Define specific input types for calculators
export interface ShareableCalculatorInputs {
  [key: string]: string | number | boolean | undefined;
}

// Share URL generator with proper typing
export function generateShareUrl(
  calculatorType: string, 
  inputs: ShareableCalculatorInputs
): string {
  const baseUrl = window.location.origin;
  const params = new URLSearchParams();
  params.set(`calc-${calculatorType}`, btoa(JSON.stringify(inputs)));
  return `${baseUrl}/${calculatorType}?${params.toString()}`;
}

// Performance timing with generic constraints
export function withTiming<TArgs extends readonly unknown[], TReturn>(
  fn: (...args: TArgs) => TReturn,
  onComplete?: (duration: number) => void
) {
  return (...args: TArgs): TReturn => {
    const start = performance.now();
    const result = fn(...args);
    const end = performance.now();
    const duration = end - start;
    
    onComplete?.(duration);
    return result;
  };
}

// Type-safe JSON parsing utility
export function safeJsonParse<T>(
  jsonString: string, 
  fallback: T
): T {
  try {
    const parsed = JSON.parse(jsonString);
    return parsed as T;
  } catch {
    return fallback;
  }
}
