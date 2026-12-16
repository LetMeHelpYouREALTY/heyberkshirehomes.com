'use client';

import { useState } from 'react';
import Section from '@/components/Section';
import { siteDetails } from '@/data/siteDetails';

type FormData = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

export default function ContactFormClient() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', interest: '', message: '' });
    }, 1000);
  };

  const { officeAddress, gbpMapsUrl, primaryPhone, email, serviceAreaLabel } =
    siteDetails.contact;
  const addressLine = `${officeAddress.street}, ${officeAddress.city}, ${officeAddress.state} ${officeAddress.zip}`;
  const embedKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  const mapEmbedSrc = embedKey
    ? `https://www.google.com/maps/embed/v1/place?key=${embedKey}&q=${encodeURIComponent(addressLine)}`
    : '';

  const inputClass =
    'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary';

  return (
    <>
      <Section
        id="contact-methods"
        title="Contact Dr. Jan Duffy — BHHS Listing Expert"
        description={`${siteDetails.agent.listingExpertTitle}. ${serviceAreaLabel}. Nevada, California, and Arizona luxury clients welcome.`}
        aeoSnippet={siteDetails.agent.listingAwards}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ContactCard
            title="Call or Text"
            body="Fastest for showings, listing strategy, or buyer search."
            href={`tel:${primaryPhone}`}
            label={primaryPhone}
          />
          <ContactCard
            title="Email"
            body="Luxury listings, relocation, or tri-state market questions."
            href={`mailto:${email}`}
            label={email}
          />
          <ContactCard
            title="Directions"
            body={siteDetails.agent.brokerage}
            href={gbpMapsUrl}
            label="Google Maps"
            external
          />
        </div>
      </Section>

      <Section
        id="contact-form"
        title="Send a Message"
        description="Buy, sell, or invest in Nevada, California, or Arizona luxury real estate"
        className="bg-warm-gray"
        aeoSnippet="Include your target neighborhood or property address so Dr. Jan can pull comps before replying."
      >
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-md space-y-6">
            {submitStatus === 'success' ? (
              <p className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                Thank you. Dr. Jan will follow up soon.
              </p>
            ) : null}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="interest" className="block text-sm font-semibold mb-2">
                I&apos;m interested in
              </label>
              <select
                id="interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select an option</option>
                <option value="listing">Listing / selling my home</option>
                <option value="buying">Buying / luxury search</option>
                <option value="california">California relocation</option>
                <option value="arizona">Arizona seasonal home</option>
                <option value="55plus">55+ community</option>
                <option value="investment">Investment property</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-white hover:bg-primary-accent px-8 py-4 rounded-full font-semibold text-lg disabled:opacity-50"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </Section>

      <Section
        id="map"
        title="Berkshire Hathaway HomeServices Office & Service Area"
        description={serviceAreaLabel}
        aeoSnippet={`Office NAP matches Google Business Profile: ${addressLine}.`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-foreground-accent mb-4">{addressLine}</p>
          {mapEmbedSrc ? (
            <iframe
              title="BHHS Nevada Properties office — Henderson NV"
              src={mapEmbedSrc}
              className="w-full aspect-video rounded-lg border-0 mb-6"
              loading="lazy"
              allowFullScreen
            />
          ) : (
            <p className="mb-6">
              <a href={gbpMapsUrl} className="text-primary underline">
                View office on Google Maps
              </a>
            </p>
          )}
          <a
            href={`tel:${primaryPhone}`}
            className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold"
          >
            Call {primaryPhone}
          </a>
        </div>
      </Section>
    </>
  );
}

function ContactCard({
  title,
  body,
  href,
  label,
  external,
}: {
  title: string;
  body: string;
  href: string;
  label: string;
  external?: boolean;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md text-center">
      <h3 className="font-bold mb-2 font-display text-lg">{title}</h3>
      <p className="text-sm text-foreground-accent mb-4">{body}</p>
      <a
        href={href}
        className="text-primary font-semibold hover:underline"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {label}
      </a>
    </div>
  );
}