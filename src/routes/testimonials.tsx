import { createFileRoute } from "@tanstack/react-router";

import { SectionHeading } from "@/components/section-heading";
import { Testimonials } from "@/components/testimonials";

const title = "Golden Sunny Tail Reviews | Golden Retriever Puppy Families";
const description =
  "Read four family testimonials about Golden Sunny Tail's Golden Retriever puppies, with customer words and family photos shared with permission.";

const canonicalUrl = "https://www.sunnytailadoption.com/testimonials";

export const Route = createFileRoute("/testimonials")({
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
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <>
      <section className="bg-gradient-cream py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <SectionHeading
            align="left"
            as="h1"
            eyebrow="Our families"
            title="The homes our puppies grew into"
            description="Have you welcomed one of our puppies home? Contact us to share your experience and a family photo."
          />
        </div>
      </section>

      <Testimonials heading={false} />
    </>
  );
}
