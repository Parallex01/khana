import PageShell from "@/components/ui/PageShell";
import Link from "next/link";

export default function ContactPage() {
  return <PageShell eyebrow="SAY HELLO" title="WE'RE ALL EARS." intro="Questions, feedback, catering ideas or just want to tell us what you loved? Send a note.">
    <div className="khana-contact-grid"><form className="khana-form" action="/contact" method="post"><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input type="email" name="email" required placeholder="you@example.com" /></label><label>Message<textarea name="message" required rows={6} placeholder="Tell us everything..." /></label><button className="khana-button khana-button-primary" type="submit">SEND MESSAGE</button></form><aside className="khana-contact-card"><p className="khana-page-eyebrow">FIND THE TEAM</p><h2>Usually online.<br />Always hungry.</h2><p>For order help, use the order tracker. For everything else, drop us a line and we’ll get back to you soon.</p><Link className="khana-text-link" href="/track-order">TRACK AN ORDER →</Link></aside></div>
  </PageShell>;
}

