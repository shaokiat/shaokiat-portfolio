import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// A tall page screenshot that pans from top to bottom while its `group` parent is hovered.
export const pan =
    "w-full h-full object-cover object-top transition-[object-position] duration-700 ease-linear motion-safe:group-hover:object-bottom motion-safe:group-hover:duration-[5000ms] motion-safe:group-focus-within:object-bottom motion-safe:group-focus-within:duration-[5000ms]";
