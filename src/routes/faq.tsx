import { createFileRoute, Link } from "@tanstack/react-router";

import { SectionHeading } from "@/components/section-heading";


const title = "Golden Retriever Puppy Adoption FAQ | Golden Sunny Tail";
const description =
  "Find answers about Golden Retriever puppy availability, order requests, meeting your puppy, upcoming litters and our health guarantee at Golden Sunny Tail.";

const canonicalUrl = "https://www.sunnytailadoption.com/faq";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Golden Sunny Tail" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  { q: "How do I enquire about a puppy?", a: "Browse Our Puppies, open a puppy profile, and complete the order form with your contact details and home information. You can also text Golden Sunny Tail." },
  { q: "Do I pay when submitting the form?", a: "No payment is taken by the order form. Send your request to confirm availability and discuss the next steps." },
  { q: "Can I see the puppy before paying?", a: "Ask to arrange a visit or video call to see the puppy with its mother before making a payment." },
  { q: "How can I ask about upcoming litters?", a: "Use the upcoming-litter waitlist form on Our Puppies to record your interest. Joining does not reserve a puppy or guarantee availability." },
  { q: "Where can I get health, deposit, refund and delivery terms?", a: "Read our Health Guarantee on the Adoption page, including the 72-hour veterinary check and purchase-price refund terms for a returned puppy with a vet-confirmed serious pre-existing illness. Contact Golden Sunny Tail for the other written terms before making a commitment or payment." },
];

function FaqPage() {
  return (
    <>
      <section className="bg-gradient-cream py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <SectionHeading
            align="left"
            as="h1"
            eyebrow="Questions"
            title="Frequently asked questions"
            description="The things families ask us most before adopting."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto w-full max-w-3xl px-5">
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="rounded-2xl border border-border bg-card p-5" open>
                <summary className="cursor-pointer font-medium">{f.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <Link to="/adoption" hash="health-guarantee" className="mt-6 inline-block font-medium text-primary underline underline-offset-4">Read our health guarantee</Link>
        </div>
      </section>
    </>
  );
}
