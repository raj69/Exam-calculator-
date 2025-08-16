'use client'
import { useUrlState } from './use-url-state';

// Define specific calculator state interfaces
export interface CalculatorStateBase {
  [key: string]: string | number | boolean | undefined;
}

// For calculator inputs that should be shareable
export function useCalculatorState<T extends CalculatorStateBase>(
  calculatorId: string,
  defaultState: T
) {
  return useUrlState(
    `calc-${calculatorId}`,
    defaultState,
    (value) => btoa(JSON.stringify(value)), // Base64 encode for cleaner URLs
    (value) => JSON.parse(atob(value)) as T  // Base64 decode with type assertion
  );
}
