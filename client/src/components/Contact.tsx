import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

/** The deep end: always uses the night palette, whatever the theme. */
export default function Contact() {
  return (
    <section id="contact" className="dark bg-background py-20 text-foreground lg:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="heading">Your move</h2>
          <p className="mb-12 mt-6 max-w-[40ch] text-xl leading-relaxed">
            Have a project in mind, or a role to talk about? I&apos;d love to hear from you.
          </p>
          <ContactInfo />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
