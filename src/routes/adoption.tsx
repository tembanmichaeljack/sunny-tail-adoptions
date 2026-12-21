import { createFileRoute } from "@tanstack/react-router";

import { AdoptionProcess } from "@/components/adoption-process";
import { OrderForm } from "@/components/order-form";
import { SectionHeading } from "@/components/section-heading";

const title = "Adoption Process & Order Form — Golden Sunny Tail";
const description =
  "How to adopt a Golden Retriever puppy: browse and choose, fill out the order form, then confirm pickup or delivery.";

const canonicalUrl = "https://www.sunnytailadoption.com/adoption";

export const Route = createFileRoute("/adoption")({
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
  component: AdoptionPage,
});

function AdoptionPage() {
  return (
    <>
      <section className="bg-gradient-cream py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <SectionHeading
            align="left"
            as="h1"
            eyebrow="Adoption"
            title="Bringing your puppy home"
            description="A short, clear path from the first photo you fall for to the day your puppy arrives."
          />
        </div>
      </section>

      <AdoptionProcess />

      <section className="py-12"><div className="mx-auto max-w-6xl px-5"><h2 className="text-2xl">Before you make a payment</h2><p className="mt-3 text-muted-foreground">Ask to visit or video call to see your puppy with its mother. Request the written health guarantee, deposit, refund and delivery terms before deciding.</p></div></section>

      <section className="pb-20">
        <div className="mx-auto w-full max-w-3xl px-5">
          <SectionHeading eyebrow="Step two" title="Order form" />
          <div className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <OrderForm />
          </div>
        </div>
      </section>
    </>
  );
}
