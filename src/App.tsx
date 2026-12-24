import React, { useState, useEffect, Suspense, lazy } from "react";
import { MotionConfig } from "motion/react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SatelliteLandingPage } from "./components/SatelliteLandingPage";
import { ScrollWebsiteLayout } from "./components/ScrollWebsiteLayout";
import { ServiceItem, EventItem } from "./types";
import { getEventById } from "./data/events";

const WhatsAppFloatingButton = lazy(() =>
  import("./components/WhatsAppFloatingButton").then((m) => ({
    default: m.WhatsAppFloatingButton,
  }))
);

// Lazy load modals so heavy assets and videos don't block the initial page render
const QuoteModal = lazy(() =>
  import("./components/QuoteModal").then((m) => ({ default: m.QuoteModal }))
);
const ServiceDetailModal = lazy(() =>
  import("./components/ServiceDetailModal").then((m) => ({
    default: m.ServiceDetailModal,
  }))
);
const PrivacyPolicyModal = lazy(() =>
  import("./components/PrivacyPolicyModal").then((m) => ({
    default: m.PrivacyPolicyModal,
  }))
);
const TermsOfServiceModal = lazy(() =>
  import("./components/TermsOfServiceModal").then((m) => ({
    default: m.TermsOfServiceModal,
  }))
);
const SitemapModal = lazy(() =>
  import("./components/SitemapModal").then((m) => ({
    default: m.SitemapModal,
  }))
);
const EventDetailModal = lazy(() =>
  import("./components/events/EventDetailModal").then((m) => ({
    default: m.EventDetailModal,
  }))
);
const ShareModal = lazy(() =>
  import("./components/ShareModal").then((m) => ({ default: m.ShareModal }))
);

export default function App() {
  const [hasEnteredWebsite, setHasEnteredWebsite] = useState<boolean>(() => {
    const initialHash = window.location.hash || "";
    return (
      initialHash.startsWith("#events/") ||
      initialHash.startsWith("#event/") ||
      initialHash === "#privacy" ||
      initialHash === "#terms" ||
      initialHash === "#sitemap" ||
      initialHash === "#share"
    );
  });
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [detailService, setDetailService] = useState<ServiceItem | null>(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isSitemapOpen, setIsSitemapOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Monitor hash changes for in-page smooth scrolling & modals
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash || "";

      if (hash === "#privacy") {
        setIsPrivacyOpen(true);
      } else if (hash === "#terms") {
        setIsTermsOpen(true);
      } else if (hash === "#sitemap") {
        setIsSitemapOpen(true);
      } else if (hash === "#share") {
        setIsShareOpen(true);
      } else if (hash.startsWith("#events/") || hash.startsWith("#event/")) {
        const slug = hash.replace(/^#(?:events|event)\//, "").trim();
        const found = getEventById(slug);
        if (found) {
          setSelectedEvent(found);
        }
      } else if (hash.startsWith("#") && hash.length > 1) {
        const el = document.querySelector(hash);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: "smooth" });
          }, 50);
        }
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleOpenQuote = (service?: ServiceItem) => {
    setSelectedService(service || null);
    setIsQuoteOpen(true);
  };

  const handleOpenDetails = (service: ServiceItem) => {
    setDetailService(service);
  };

  const handleSelectEvent = (event: EventItem) => {
    setSelectedEvent(event);
    window.location.hash = `#events/${event.id}`;
  };

  const handleCloseEventModal = () => {
    setSelectedEvent(null);
    window.location.hash = "#events";
  };

  const handleEnterWebsite = (targetSection?: string) => {
    setHasEnteredWebsite(true);
    if (targetSection && targetSection.startsWith("#")) {
      window.location.hash = targetSection;
      window.setTimeout(() => {
        const el = document.querySelector(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const handleReturnToSatellite = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setHasEnteredWebsite(false);
  };

  // Preserve the exact existing Satellite Landing Page gateway unchanged
  if (!hasEnteredWebsite) {
    return (
      <MotionConfig reducedMotion="user">
        <SatelliteLandingPage onEnterWebsite={handleEnterWebsite} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollWebsiteLayout
        header={
          <Header
            onOpenQuote={() => handleOpenQuote()}
            onOpenSitemap={() => setIsSitemapOpen(true)}
            onOpenShare={() => setIsShareOpen(true)}
            onReturnToSatellite={handleReturnToSatellite}
          />
        }
        footer={
          <Footer
            onOpenPrivacy={() => setIsPrivacyOpen(true)}
            onOpenTerms={() => setIsTermsOpen(true)}
            onOpenSitemap={() => setIsSitemapOpen(true)}
            onOpenShare={() => setIsShareOpen(true)}
          />
        }
        onOpenQuote={handleOpenQuote}
        onOpenServiceDetails={handleOpenDetails}
        onSelectEvent={handleSelectEvent}
        onReturnToSatellite={handleReturnToSatellite}
      />

      {/* Event Detail Modal */}
      {selectedEvent && (
        <Suspense fallback={null}>
          <EventDetailModal
            event={selectedEvent}
            isOpen={!!selectedEvent}
            onClose={handleCloseEventModal}
            onSelectEvent={handleSelectEvent}
          />
        </Suspense>
      )}

      {/* Quote Request Modal */}
      {isQuoteOpen && (
        <Suspense fallback={null}>
          <QuoteModal
            isOpen={isQuoteOpen}
            onClose={() => setIsQuoteOpen(false)}
            preselectedService={selectedService}
          />
        </Suspense>
      )}

      {/* Service Detail Modal */}
      {detailService && (
        <Suspense fallback={null}>
          <ServiceDetailModal
            service={detailService}
            onClose={() => setDetailService(null)}
            onRequestQuote={(srv) => handleOpenQuote(srv)}
          />
        </Suspense>
      )}

      {/* Privacy Policy Modal */}
      {isPrivacyOpen && (
        <Suspense fallback={null}>
          <PrivacyPolicyModal
            isOpen={isPrivacyOpen}
            onClose={() => setIsPrivacyOpen(false)}
          />
        </Suspense>
      )}

      {/* Terms of Service Modal */}
      {isTermsOpen && (
        <Suspense fallback={null}>
          <TermsOfServiceModal
            isOpen={isTermsOpen}
            onClose={() => setIsTermsOpen(false)}
          />
        </Suspense>
      )}

      {/* Sitemap Directory Modal */}
      {isSitemapOpen && (
        <Suspense fallback={null}>
          <SitemapModal
            isOpen={isSitemapOpen}
            onClose={() => setIsSitemapOpen(false)}
            onSelectService={handleOpenDetails}
            onOpenPrivacy={() => setIsPrivacyOpen(true)}
            onOpenTerms={() => setIsTermsOpen(true)}
            onOpenQuote={(srv) => handleOpenQuote(srv)}
          />
        </Suspense>
      )}

      {/* Share Website Modal */}
      {isShareOpen && (
        <Suspense fallback={null}>
          <ShareModal
            isOpen={isShareOpen}
            onClose={() => setIsShareOpen(false)}
          />
        </Suspense>
      )}

      {/* Floating WhatsApp Quick Contact Widget */}
      <Suspense fallback={null}>
        <WhatsAppFloatingButton onOpenShare={() => setIsShareOpen(true)} />
      </Suspense>
    </MotionConfig>
  );
}
