import { CartSummary } from "@/components/cart/CartSummary";
import { CartScope } from "@/domain/cart";
import { useActualPrices } from "@/pages/useActualPrices";
import { useOwnedCounts } from "@/pages/useOwnedCounts";

export function CalculationPage({ scope }: { scope: CartScope }) {
  const owned = useOwnedCounts();
  const actualPrices = useActualPrices();
  return (
    <CartSummary
      scope={scope}
      owned={owned}
      // 시세 조작 모드는 입력한 시세만 보인다(실제 시세 열 없음)
      actualPrices={scope === "free" ? undefined : actualPrices}
    />
  );
}
