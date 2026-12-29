import React from 'react';
import { MessageCircle, Phone, FileText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface WhatsAppFloatingButtonProps {
  onOpenShare?: () => void;
  onGetQuote?: () => void;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  onGetQuote,
}) => {
  const { t } = useLanguage();
  const phoneNumber = '918273753398';
  const defaultMessage = t('wa.defaultMsg');
  const whatsappChatUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  const handleQuoteClick = () => {
    if (onGetQuote) {
      onGetQuote();
      return;
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', '#contact');
    }
  };

  return (
    <>
      {/* Desktop: Single clean WhatsApp button only, positioned clear of footer text */}
      <a
        id="whatsapp-floating-widget"
        href={whatsappChatUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GEOVERSED on WhatsApp (+91 82737 53398)"
        title="WhatsApp: +91 82737 53398"
        className="hidden md:flex fixed bottom-6 left-6 z-40 items-center justify-center w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-6 h-6 fill-current" aria-hidden="true" />
      </a>

      {/* Mobile: Sticky bottom action bar (Call · WhatsApp · Get Quote) with 48px touch targets */}
      <nav
        aria-label="Quick contact actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/98 backdrop-blur-md border-t border-border shadow-[0_-4px_20px_rgba(15,23,42,0.08)] grid grid-cols-3 divide-x divide-border/70 pb-[env(safe-area-inset-bottom)]"
      >
        <a
          href="tel:+918273753398"
          aria-label="Call +91 82737 53398"
          className="flex items-center justify-center gap-1.5 min-h-[48px] text-xs font-semibold text-foreground hover:bg-muted active:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50"
        >
          <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={whatsappChatUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp +91 82737 53398"
          className="flex items-center justify-center gap-1.5 min-h-[48px] text-xs font-semibold text-[#15803D] hover:bg-emerald-50 active:bg-emerald-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600/50"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={handleQuoteClick}
          className="flex items-center justify-center gap-1.5 min-h-[48px] text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/90 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70"
        >
          <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Get Quote</span>
        </button>
      </nav>
    </>
  );
};
