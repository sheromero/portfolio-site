import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function safeParseInt(intString: string): number {
    const value = parseInt(intString);

    if (
      isNaN(value) ||
      value < Number.MIN_SAFE_INTEGER ||
      value > Number.MAX_SAFE_INTEGER
    ) {
        throw new Error("Invalid integer: " + intString);
    }

    return value;
}

export function strictParseInt(intString: string): number {
    if (!/^-?\d+$/.test(intString)) {
        throw new Error("Invalid integer: " + intString);
    }

    return safeParseInt(intString);
}