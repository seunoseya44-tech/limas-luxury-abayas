/** Naira, no kobo unless needed: 45000 → "₦45,000". Safe for server and client components. */
export const formatPrice = (amount: number) =>
  `₦${amount.toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
