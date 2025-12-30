

// Basic billing calculation helpers.
// These are small, deterministic utilities — adjust to match your exact business rules.

export function calculateSupplierAmount(liters: number, fat: number, fatRateMultiplier: number, basePricePerLiter: number) {
  // Example: amount = liters * (basePricePerLiter + fat * fatRateMultiplier)
  const pricePerLiter = basePricePerLiter + fat * fatRateMultiplier;
  const amount = liters * pricePerLiter;
  return Number(amount.toFixed(2));
}

export function calculateHouseholdAmount(liters: number, fixedPricePerLiter: number) {
  return Number((liters * fixedPricePerLiter).toFixed(2));
}
