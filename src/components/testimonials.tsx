import { Quote } from "lucide-react";

import family1Photo from "@/assets/family-1-photo.jpg";
import familyDana from "@/assets/family-dana.jpg";
import familyBrandy from "@/assets/family-brandy.jpg";
import familyJoshs from "@/assets/family-joshs.jpg";
import { SectionHeading } from "@/components/section-heading";

type Testimonial = {
  name: string;
  place: string;
  puppy: string;
  quote: string;
  photo: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Alvarez",
    place: "Bend, Oregon",
    puppy: "Adopted Rosie, 2026",
    photo: family1Photo,
    quote:
      "Rosie arrived healthy, calm and already crate trained. Our girls have not stopped smiling since the day she came home.",
  },
  {
    name: "Dana",
    place: "Seattle, Washington",
    puppy: "Adopted Finn, 2026",
    photo: familyDana,
    quote:
      "Every question we asked was answered within hours. Finn settled into apartment life in under a week exactly the temperament they described. My true companion.",
  },
  {
    name: "Brandy & Braxton",
    place: "Boise, Idaho",
    puppy: "Adopted Pepper, 2026",
    photo: familyBrandy,
    quote:
      "Pepper walks beautifully and is gentle with my daughter. Three years on, they still check in on her birthday.",
  },
  {
    name: "The Josh's family",
    place: "Sacramento, California",
    puppy: "Adopted Moose, 2025",
    photo: familyJoshs,
    quote:
      "Moose flew in with a nanny and walked off the plane wagging. Paperwork, vet records and microchip were all ready before we even asked. We love and are happy to have as part of us.",
  },
];

export function Testimonials({
  heading = true,
  limit,
}: {
  heading?: boolean;
  limit?: number;
}) {
  const approvedTestimonials = testimonials; // The owner approved displaying all four existing reviews.
  const items = typeof limit === "number" ? approvedTestimonials.slice(0, limit) : approvedTestimonials;

  if (!items.length) return null;

  return (
    <section aria-label="Family testimonials" className="py-14 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
        {heading ? (
          <SectionHeading
            eyebrow="Happy homes"
            title="Families & their goldens"
            description="Photos and words from the homes our puppies grew up in."
          />
        ) : null}

        <div
          className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${
            heading ? "mt-10 sm:mt-12" : ""
          }`}
        >
          {items.map((t) => (
            <figure
              key={t.name}
              className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
            >
              <span aria-hidden="true" className="absolute inset-x-8 top-0 h-0.5 bg-honey/70" />
              <figcaption className="flex flex-1 flex-col">
                <div className="flex items-center gap-4">
                  <img
                    src={t.photo}
                    alt={`${t.name} with their Golden Retriever`}
                    loading="lazy"
                    width={96}
                    height={96}
                    className="size-20 shrink-0 rounded-full object-cover object-center ring-4 ring-accent sm:size-24"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-lg leading-snug text-foreground sm:text-xl">{t.name}</p>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-muted-foreground">{t.puppy}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-3" aria-hidden="true">
                  <Quote className="size-6 shrink-0 text-honey" />
                  <span className="h-px flex-1 bg-border" />
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-7 text-foreground/85 sm:text-[15px]">
                  <p>“{t.quote}”</p>
                </blockquote>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
