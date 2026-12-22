import { useEffect, useState } from 'react';
import { SITE_CONFIG, TESTIMONIALS, type TestimonialItem } from '../config/siteConfig';

export interface GoogleReviewsState {
  rating: string;
  totalReviews: string;
  googleUrl: string;
  reviews: TestimonialItem[];
  isLive: boolean;
}

const DEFAULT_STATE: GoogleReviewsState = {
  rating: SITE_CONFIG.googleRating,
  totalReviews: SITE_CONFIG.googleReviewCount,
  googleUrl: SITE_CONFIG.googleProfileUrl,
  reviews: TESTIMONIALS,
  isLive: false,
};

export function useGoogleReviews(): GoogleReviewsState {
  const [state, setState] = useState<GoogleReviewsState>(DEFAULT_STATE);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const resp = await fetch('/api/google-reviews');
        if (!resp.ok) return;

        const data = (await resp.json()) as {
          source?: string;
          configured?: boolean;
          rating?: number;
          totalReviews?: number;
          googleUrl?: string;
          reviews?: Array<{
            id: string;
            author: string;
            roleOrEvent: string;
            rating: number;
            quote: string;
            sourceLabel: string;
            avatarUrl?: string;
          }>;
        };

        if (cancelled || !data.configured || data.source !== 'google') return;

        setState({
          rating: data.rating ? data.rating.toFixed(1) : SITE_CONFIG.googleRating,
          totalReviews: data.totalReviews
            ? String(data.totalReviews)
            : SITE_CONFIG.googleReviewCount,
          googleUrl: data.googleUrl || SITE_CONFIG.googleProfileUrl,
          reviews:
            data.reviews && data.reviews.length > 0
              ? data.reviews.map((r) => ({
                  ...r,
                  printPlaceholderLabel: 'Google Verificado',
                }))
              : TESTIMONIALS,
          isLive: true,
        });
      } catch {
        // Fallback silencioso para os dados locais em dev ou offline
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
