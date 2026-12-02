import { ContactForm } from '../../components/contact-form';
import { Header, email } from '../../components/site';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Reminising about early access, partnerships, careers, and other inquiries.',
  alternates: { canonical: '/contact/' },
};


export default function Contact() {
  return <>
    <Header />
    <main id="main" tabIndex={-1} className="reading contact-page">
      <h1>Contact Reminising</h1>
      <p>Get in touch about early access, partnerships, careers, or another inquiry.</p>
      <p>You can also email us at <a href={`mailto:${email}`}>{email}</a>.</p>
      <ContactForm email={email} />
    </main>
  </>;
}
