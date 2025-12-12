export const PLATFORM_FEE_PERCENTAGE = 0.1 // 10% platform fee

export function calculateTransactionAmounts(itemPrice: number) {
  const amount = itemPrice
  const platformFee = amount * PLATFORM_FEE_PERCENTAGE
  const sellerAmount = amount - platformFee

  return {
    amount,
    platformFee,
    sellerAmount,
  }
}
