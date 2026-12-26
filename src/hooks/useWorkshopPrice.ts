import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config/platform';

export type WorkshopProgramSlug = '3-hour-kurti-masterclass' | '2-day-blouse-masterclass';

interface WorkshopPriceEntry {
  title: string;
  amountInr: number;
  priceDisplay: string;
}

type WorkshopPricingMap = Partial<Record<WorkshopProgramSlug, WorkshopPriceEntry>>;

let cachedPricing: WorkshopPricingMap | null = null;
let pendingFetch: Promise<WorkshopPricingMap | null> | null = null;

async function fetchWorkshopPricing(): Promise<WorkshopPricingMap | null> {
  if (cachedPricing) return cachedPricing;
  if (!API_BASE_URL) return null;
  if (!pendingFetch) {
    pendingFetch = fetch(`${API_BASE_URL}/api/v1/public/workshops/pricing`)
      .then(async (res) => {
        if (!res.ok) return null;
        const data = (await res.json()) as { programs?: WorkshopPricingMap };
        if (data.programs) {
          cachedPricing = data.programs;
        }
        return cachedPricing;
      })
      .catch(() => null)
      .finally(() => {
        pendingFetch = null;
      });
  }
  return pendingFetch;
}

export function useWorkshopPrice(
  program: WorkshopProgramSlug,
  fallbackAmountInr: number,
  fallbackPriceDisplay: string,
): WorkshopPriceEntry {
  const [entry, setEntry] = useState<WorkshopPriceEntry>(() => {
    const cached = cachedPricing?.[program];
    return (
      cached ?? {
        title: '',
        amountInr: fallbackAmountInr,
        priceDisplay: fallbackPriceDisplay,
      }
    );
  });

  useEffect(() => {
    let active = true;
    void fetchWorkshopPricing().then((programs) => {
      if (!active) return;
      const live = programs?.[program];
      if (live) setEntry(live);
    });
    return () => {
      active = false;
    };
  }, [program]);

  return entry;
}
