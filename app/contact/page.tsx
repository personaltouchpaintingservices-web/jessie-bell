import type { Metadata } from 'next';
import ContactForm from '@/app/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Jessie Bell',
  description: 'Send Jessie Bell a private message: story ideas, feedback or business enquiries.',
};

export default function ContactPage() {
  return (
    <section className="narrow">
      <div className="eyebrow">Get in touch</div>
      <h2>Write to Jessie</h2>
      <p>
        Got a story idea, a favourite character, feedback, or a business enquiry? Send it here. Messages are
        private and go straight to me. Want to chat with other readers instead? Come sit with us in{' '}
        <a href="/living-room">The Living Room</a>.
      </p>
      <ContactForm />
      <p className="muted small-print">
        Please don&rsquo;t send personal details you wouldn&rsquo;t want stored. I don&rsquo;t take custom
        requests through this form.
      </p>
    </section>
  );
}
