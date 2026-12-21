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
  const approvedTestimonials: Testimonial[] = []; // Display only owner-verified reviews.
  const items = typeof limit === "number" ? approvedTestimonials.slice(0, limit) : approvedTestimonials;

  if (!items.length) return null;

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
        {heading ? (
          <SectionHeading
            eyebrow="Happy homes"
            title="Families & their goldens"
            description="Photos and words from the homes our puppies grew up in."
          />
        ) : null}

        <div
          className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
            heading ? "mt-10 sm:mt-12" : ""
          }`}
        >
          {items.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lg"
            >
              <img
                src={t.photo}
                alt={`${t.name} with their Golden Retriever`}
                loading="lazy"
                width={1000}
                height={800}
                className="mx-auto mt-6 size-20 rounded-full object-cover object-center sm:size-24"
              />
              <figcaption className="flex flex-1 flex-col p-4">

                <blockquote className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                  <Quote className="mb-1 inline size-3.5 text-primary/40" /> {t.quote}
                </blockquote>
                <div className="mt-3 border-t border-border pt-3">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.puppy}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
