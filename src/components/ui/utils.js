// Tailwind class merge utility
export function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}
