import { createFileRoute, Link } from "@tanstack/react-router";

import { AdoptionProcess } from "@/components/adoption-process";
import { OrderForm } from "@/components/order-form";
import { SectionHeading } from "@/components/section-heading";

const title = "Golden Retriever Puppy Adoption & Health Guarantee | Golden Sunny Tail";
const description =
  "Learn how to request a Golden Retriever puppy, confirm pickup or delivery, and read our 72-hour veterinary check and purchase-price refund health guarantee.";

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

      <section className="py-12"><div className="mx-auto max-w-6xl px-5"><h2 className="text-2xl">Before you make a payment</h2><p className="mt-3 text-muted-foreground">Ask to visit or see photos and videos of your puppy. Read our health guarantee below and request the written deposit, refund and delivery terms before deciding.</p><Link to="/adoption" hash="health-guarantee" className="mt-4 inline-block font-medium text-primary underline underline-offset-4">Read our health guarantee</Link></div></section>

      <section id="health-guarantee" aria-labelledby="health-guarantee-title" className="scroll-mt-24 pb-16">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <h2 id="health-guarantee-title" className="text-3xl">Our Health Guarantee</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Welcoming a puppy into your family is a special moment. At Golden Sunny Tail, we want you to feel informed and confident about your puppy’s health.</p>
            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-xl">Before your puppy comes home</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">We will share the health information and any vaccination or deworming records available for your puppy, and disclose any known health concerns before pickup or delivery.</p>
              </div>
              <div>
                <h3 className="text-xl">Your puppy’s first checkup</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">Please arrange an examination with a licensed veterinarian within <strong className="font-semibold text-foreground">72 hours of receiving your puppy</strong>. This helps establish a care plan and identify any immediate concerns.</p>
              </div>
              <div>
                <h3 className="text-xl">If a serious health concern is found</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">If that examination identifies a serious illness that the veterinarian confirms was present before your puppy came home, please contact us promptly and provide the written veterinary findings. Under this guarantee, you may return the puppy for a <strong className="font-semibold text-foreground">refund of the puppy’s purchase price</strong>, with arrangements guided by veterinary advice.</p>
              </div>
              <div>
                <h3 className="text-xl">What this guarantee does not cover</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">This guarantee does not cover routine care, veterinary expenses, injuries or illnesses acquired after transfer, or future changes in size, appearance, temperament, or health. It does not replace ongoing veterinary care or any rights provided by applicable law.</p>
              </div>
              <div>
                <h3 className="text-xl">Questions before committing?</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">Message us to discuss your puppy’s health information and request the written terms before making a payment.</p>
                <Link to="/contact" className="mt-3 inline-block font-medium text-primary underline underline-offset-4">Contact Golden Sunny Tail</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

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
