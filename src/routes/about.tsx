import { createFileRoute } from "@tanstack/react-router";

import { SectionHeading } from "@/components/section-heading";

const title = "About Golden Sunny Tail | Golden Retriever Puppies";
const description =
  "Learn about Golden Sunny Tail and ask to meet your Golden Retriever puppy before making a payment.";

const canonicalUrl = "https://www.sunnytailadoption.com/about";

export const Route = createFileRoute("/about")({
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
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-gradient-cream py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div>
            <SectionHeading
              align="left"
              as="h1"
              eyebrow="About us"
              title="Meet Golden Sunny Tail"
              description="Explore our Golden Retriever puppy profiles and contact us to discuss your home and what you are looking for."
            />
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Before paying, ask to arrange a visit or video call to see your puppy with its mother.
            </p>
          </div>

        </div>
      </section>

    </>
  );
}
