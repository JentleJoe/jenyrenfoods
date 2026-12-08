// Single source for contact details used across the site.
export const SALES_PHONE = '+2349164778395';
export const SALES_PHONE_DISPLAY = '+234 916 477 8395';
export const ALT_PHONE = '+2347082474369';
export const ALT_PHONE_DISPLAY = '+234 708 247 4369';
export const EMAIL = 'jennykingsglobal2022@gmail.com';
export const ADDRESS = 'Tom Adigwe Street Off DLA Road, Asaba, Delta State';
export const HOURS = 'Mon – Sat: 9:00 AM – 7:00 PM';

/**
 * WhatsApp click-to-chat link, optionally with a prefilled message.
 * @param {string} [text] message to prefill
 * @param {string} [phone] E.164 number, defaults to the sales line
 */
export const whatsappLink = (text, phone = SALES_PHONE) => {
  const number = phone.replace(/\D/g, '');
  return text
    ? `https://wa.me/${number}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${number}`;
};

export const telLink = (phone = SALES_PHONE) => `tel:${phone}`;
