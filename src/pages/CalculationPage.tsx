import { CartSummary } from "@/components/cart/CartSummary";
import { CartScope } from "@/domain/cart";
import { useActualPrices } from "@/pages/useActualPrices";
import { useOwnedCounts } from "@/pages/useOwnedCounts";

export function CalculationPage({ scope }: { scope: CartScope }) {
  const owned = useOwnedCounts();
  const actualPrices = useActualPrices();
  return (
    <CartSummary scope={scope} owned={owned} actualPrices={actualPrices} />
  );
}
