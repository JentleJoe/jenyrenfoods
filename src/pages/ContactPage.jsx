import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import {
  SALES_PHONE, SALES_PHONE_DISPLAY, ALT_PHONE, ALT_PHONE_DISPLAY, EMAIL, ADDRESS, HOURS,
  telLink, whatsappLink,
} from '../lib/contact';

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
const textLink = 'font-medium text-brown-800 underline decoration-honey-500 decoration-2 underline-offset-4 hover:text-brown-900';

const ContactPage = () => {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-cream-50 to-honey-50 py-8 md:py-16">
        <div className="container-custom px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brown-900 mb-6">
            Get in <span className="text-accent">Touch</span>
          </h1>
          <p className="text-xl text-brown-600 max-w-3xl mx-auto text-pretty">
            Have questions about our products? Want to place a bulk order?
            We&apos;d love to hear from you and help you with all your African food needs.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="contact-details">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 id="contact-details" className="sr-only">Contact details</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <li className="text-center">
              <span className="w-16 h-16 bg-honey-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brown-700" aria-hidden="true">
                <MapPin className="w-6 h-6" />
              </span>
              <h3 className="font-semibold text-brown-900 mb-2">Visit Our Office</h3>
              <p className="mb-1">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={textLink}>{ADDRESS}</a>
              </p>
              <p className="text-sm text-brown-600">{HOURS}</p>
            </li>
            <li className="text-center">
              <span className="w-16 h-16 bg-honey-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brown-700" aria-hidden="true">
                <Phone className="w-6 h-6" />
              </span>
              <h3 className="font-semibold text-brown-900 mb-2">Call or WhatsApp</h3>
              <p className="flex flex-col items-center gap-1 mb-1">
                <a href={telLink(SALES_PHONE)} className={`${textLink} py-1`}>{SALES_PHONE_DISPLAY}</a>
                <a href={telLink(ALT_PHONE)} className={`${textLink} py-1`}>{ALT_PHONE_DISPLAY}</a>
              </p>
              <p className="text-sm text-brown-600">Available on calls and WhatsApp during business hours</p>
            </li>
            <li className="text-center">
              <span className="w-16 h-16 bg-honey-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brown-700" aria-hidden="true">
                <Mail className="w-6 h-6" />
              </span>
              <h3 className="font-semibold text-brown-900 mb-2">Email Us</h3>
              <p className="mb-1">
                <a href={`mailto:${EMAIL}`} className={`${textLink} break-all`}>{EMAIL}</a>
              </p>
              <p className="text-sm text-brown-600">We respond within 24 hours</p>
            </li>
            <li className="text-center">
              <span className="w-16 h-16 bg-honey-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brown-700" aria-hidden="true">
                <Clock className="w-6 h-6" />
              </span>
              <h3 className="font-semibold text-brown-900 mb-2">Business Hours</h3>
              <p className="text-brown-600 mb-1">{HOURS}</p>
              <p className="text-sm text-brown-600">Sunday: Closed</p>
            </li>
          </ul>

          <AnimatedSection className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-cream-50 to-honey-50 rounded-3xl p-6 sm:p-8 md:p-12 border border-honey-200">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-brown-900 mb-4 text-balance">
                  Ready to Get in Touch?
                </h2>
                <p className="text-brown-600 text-lg text-pretty">
                  Choose your preferred method to contact us. We&apos;re here to help with all your African food needs!
                </p>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <li>
                  <a
                    href={telLink()}
                    className="group block h-full bg-honey-500 text-brown-800 p-6 rounded-2xl hover:bg-honey-600 hover:shadow-lg transition-[background-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-1 text-center"
                  >
                    <Phone className="w-8 h-8 mx-auto mb-3" aria-hidden="true" />
                    <span className="block font-semibold text-lg mb-2">Call Jenyrenfoods Sales</span>
                    <span className="block text-sm">{SALES_PHONE_DISPLAY}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink('Hello Jenyrenfoods, I have a question.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full bg-forest-700 text-white p-6 rounded-2xl hover:bg-forest-800 hover:shadow-lg transition-[background-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-1 text-center"
                  >
                    <FaWhatsapp className="w-8 h-8 mx-auto mb-3" aria-hidden="true" />
                    <span className="block font-semibold text-lg mb-2">Chat on WhatsApp</span>
                    <span className="block text-sm">Quick &amp; convenient</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="group block h-full bg-brown-500 text-white p-6 rounded-2xl hover:bg-brown-600 hover:shadow-lg transition-[background-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-1 text-center"
                  >
                    <Mail className="w-8 h-8 mx-auto mb-3" aria-hidden="true" />
                    <span className="block font-semibold text-lg mb-2">Email Jenyrenfoods</span>
                    <span className="block text-sm">For detailed inquiries</span>
                  </a>
                </li>
              </ul>

              <div className="mt-8 text-center">
                <p className="text-brown-600 mb-4">
                  <strong>Alternative contact:</strong>{' '}
                  <a href={telLink(ALT_PHONE)} className={textLink}>{ALT_PHONE_DISPLAY}</a>
                </p>
                <p className="text-sm text-brown-600">Business Hours: Monday - Saturday, 9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-cream-50">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brown-900 mb-4">
              Find Us on the Map
            </h2>
            <p className="text-xl text-brown-600 text-pretty">
              Visit our office in Asaba, Delta State for direct inquiries and product pickup.
            </p>
          </AnimatedSection>

          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <div className="h-96 md:h-[500px] bg-cream-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.7893!2d6.7247!3d6.2063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMjIuNyJOIDZwNDMnMjguOSJF!5e0!3m2!1sen!2s!4v1640000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map showing the Jenyrenfoods office in Asaba"
              ></iframe>
            </div>

            <div className="p-6 bg-gradient-to-r from-cream-50 to-honey-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <h3 className="font-semibold text-brown-900 mb-2">Address</h3>
                  <p className="text-brown-600">{ADDRESS}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-brown-900 mb-2">Phone / WhatsApp</h3>
                  <p className="flex flex-col items-center">
                    <a href={telLink(SALES_PHONE)} className={`${textLink} py-1`}>{SALES_PHONE_DISPLAY}</a>
                    <a href={telLink(ALT_PHONE)} className={`${textLink} py-1`}>{ALT_PHONE_DISPLAY}</a>
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-brown-900 mb-2">Hours</h3>
                  <p className="text-brown-600">{HOURS}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
