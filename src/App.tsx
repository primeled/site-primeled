import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProcessTimeline } from './components/ProcessTimeline';
import { WhyPrimeSection } from './components/WhyPrimeSection';
import { PortfolioCarousel } from './components/PortfolioCarousel';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { MarqueeBanner } from './components/MarqueeBanner';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FloatingCta } from './components/FloatingCta';
import { QuoteModal } from './components/QuoteModal';
import { ScrollProgress } from './components/ScrollProgress';
import { PanelEstimator } from './components/PanelEstimator';
import { ExitIntentModal } from './components/ExitIntentModal';
import { useGoogleReviews } from './hooks/useGoogleReviews';

export function App() {
  const [quoteModal, setQuoteModal] = useState<{ open: boolean; context?: string }>({
    open: false,
  });
  const googleData = useGoogleReviews();

  const openQuote = (context?: string) => {
    setQuoteModal({ open: true, context });
  };

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <ScrollProgress />
      <Navbar onOpenQuote={openQuote} />

      <main>
        <Hero onOpenQuote={openQuote} googleData={googleData} />
        <ServicesSection onOpenQuote={openQuote} />
        <PanelEstimator onSelectEstimate={(summary) => openQuote(summary)} />
        <ProcessTimeline onOpenQuote={openQuote} />
        <WhyPrimeSection onOpenQuote={openQuote} googleData={googleData} />
        <PortfolioCarousel onOpenQuote={openQuote} />
        <TestimonialsSection onOpenQuote={openQuote} googleData={googleData} />
        <FinalCtaSection googleData={googleData} />
        <MarqueeBanner />
        <FaqAndFooter onOpenQuote={openQuote} />
      </main>

      <FloatingCta onOpenQuote={openQuote} />

      <QuoteModal
        isOpen={quoteModal.open}
        contextLabel={quoteModal.context}
        onClose={() => setQuoteModal({ open: false })}
      />
      <ExitIntentModal onAcceptQuote={openQuote} />
    </div>
  );
}

export default App;
