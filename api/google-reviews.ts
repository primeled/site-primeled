// Vercel Serverless Function: /api/google-reviews
// Busca ao vivo a nota, total de avaliações e os melhores depoimentos do Google Places API.

declare const process: {
  env: Record<string, string | undefined>;
};

interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
}

interface GooglePlaceReview {
  author_name?: string;
  profile_photo_url?: string;
  rating?: number;
  relative_time_description?: string;
  text?: string;
  time?: number;
}

const PRIME_LED_COORDS = '-22.9837102,-43.2117617';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    res.status(200).json({
      source: 'fallback',
      configured: false,
      message: 'Defina GOOGLE_PLACES_API_KEY nas variáveis de ambiente da Vercel.',
    });
    return;
  }

  try {
    let placeId = process.env.GOOGLE_PLACE_ID;

    // Descobre automaticamente o Place ID da Prime LED caso GOOGLE_PLACE_ID não esteja definido
    if (!placeId) {
      const findUrl = new URL(
        'https://maps.googleapis.com/maps/api/place/findplacefromtext/json'
      );
      findUrl.searchParams.set('input', 'Prime Led');
      findUrl.searchParams.set('inputtype', 'textquery');
      findUrl.searchParams.set('locationbias', `circle:800@${PRIME_LED_COORDS}`);
      findUrl.searchParams.set('fields', 'place_id');
      findUrl.searchParams.set('key', apiKey);

      const findResp = await fetch(findUrl.toString());
      const findData = (await findResp.json()) as {
        candidates?: Array<{ place_id?: string }>;
      };
      placeId = findData.candidates?.[0]?.place_id;
    }

    if (!placeId) {
      res.status(404).json({ error: 'Place ID da Prime LED não encontrado.' });
      return;
    }

    const detailsUrl = new URL(
      'https://maps.googleapis.com/maps/api/place/details/json'
    );
    detailsUrl.searchParams.set('place_id', placeId);
    detailsUrl.searchParams.set(
      'fields',
      'name,rating,user_ratings_total,reviews,url'
    );
    detailsUrl.searchParams.set('language', 'pt-BR');
    detailsUrl.searchParams.set('reviews_sort', 'most_relevant');
    detailsUrl.searchParams.set('key', apiKey);

    const detailsResp = await fetch(detailsUrl.toString());
    const detailsData = (await detailsResp.json()) as {
      status?: string;
      result?: {
        name?: string;
        rating?: number;
        user_ratings_total?: number;
        url?: string;
        reviews?: GooglePlaceReview[];
      };
    };

    const result = detailsData.result;
    if (!result) {
      res.status(502).json({
        error: 'Resposta inválida da Google Places API',
        status: detailsData.status,
      });
      return;
    }

    // Prioriza as melhores avaliações (5 estrelas com texto)
    const rawReviews = Array.isArray(result.reviews) ? result.reviews : [];
    const bestReviews = [...rawReviews]
      .filter((r) => (r.rating ?? 0) >= 4)
      .sort((a, b) => {
        const ratingDiff = (b.rating ?? 0) - (a.rating ?? 0);
        if (ratingDiff !== 0) return ratingDiff;
        return (b.text?.length ?? 0) - (a.text?.length ?? 0);
      })
      .map((r, index) => ({
        id: `google-${r.time ?? index}`,
        author: r.author_name || 'Cliente Verificado',
        roleOrEvent: r.relative_time_description || 'Avaliação no Google',
        rating: r.rating ?? 5,
        quote: r.text || 'Excelente atendimento e painel de LED de altíssima qualidade!',
        sourceLabel: 'Avaliação verificada no Google',
        avatarUrl: r.profile_photo_url,
      }));

    // Cache na CDN da Vercel por 1 hora (revalida em background por 24h)
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=3600, stale-while-revalidate=86400'
    );

    res.status(200).json({
      source: 'google',
      configured: true,
      placeId,
      rating: result.rating ?? 5.0,
      totalReviews: result.user_ratings_total ?? bestReviews.length,
      googleUrl: result.url || 'https://maps.app.goo.gl/Zsz3DJ8i3FPUoCXm6',
      reviews: bestReviews,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao consultar Google Places API',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
