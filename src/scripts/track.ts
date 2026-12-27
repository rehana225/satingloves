/** Sends one named conversion to whichever analytics tools are switched on. */
export function track(event: 'partnership_inquiry_submitted' | 'fit_call_booked', data: Record<string, string> = {}) {
  const booked = event === 'fit_call_booked';
  // With GA4 loaded directly, gtag handles it. Otherwise GTM reads the dataLayer event.
  if (window.gtag) window.gtag('event', event, data);
  else window.dataLayer?.push({ event, ...data });
  window.fbq?.('track', booked ? 'Schedule' : 'Lead', data);
  const li = booked ? import.meta.env.PUBLIC_LINKEDIN_BOOKING_CONVERSION_ID : import.meta.env.PUBLIC_LINKEDIN_INQUIRY_CONVERSION_ID;
  if (li) window.lintrk?.('track', { conversion_id: Number(li) });
}
