interface ImportMetaEnv {
  readonly PUBLIC_BOOKING_URL?: string;
  readonly PUBLIC_GA4_ID?: string;
  readonly PUBLIC_GTM_ID?: string;
  readonly PUBLIC_META_PIXEL_ID?: string;
  readonly PUBLIC_LINKEDIN_PARTNER_ID?: string;
  readonly PUBLIC_LINKEDIN_INQUIRY_CONVERSION_ID?: string;
  readonly PUBLIC_LINKEDIN_BOOKING_CONVERSION_ID?: string;
  readonly PUBLIC_SAME_AS?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv }
interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void; lintrk?: (...a: unknown[]) => void; Calendly?: { initInlineWidget(o: object): void } }
