const LINKS = [
  { label: "Email", text: "avi.watwani@gmail.com", href: "mailto:avi.watwani@gmail.com" },
  { label: "Phone", text: "+91 8390226655", href: "tel:+918390226655" },
  { label: "LinkedIn", text: "linkedin.com/in/avi-watwani", href: "https://www.linkedin.com/in/avi-watwani/" },
];

export default function ContactInfo() {
  return (
    <dl className="space-y-5 text-xl">
      {LINKS.map(({ label, text, href }) => (
        <div key={label}>
          <dt className="text-base text-muted-foreground">{label}</dt>
          <dd>
            <a
              href={href}
              className="text-link break-words"
              {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}
            >
              {text}
            </a>
          </dd>
        </div>
      ))}
      <div>
        <dt className="text-base text-muted-foreground">Location</dt>
        <dd className="font-semibold">Mumbai, India</dd>
      </div>
    </dl>
  );
}
