import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { puppies } from "@/data/puppies";
import { findPuppy } from "@/lib/enquiries";
import { OrderForm } from "@/components/order-form";
import { AdoptionProcess } from "@/components/adoption-process";
import { ContactActions } from "@/components/contact-actions";

export const Route = createFileRoute("/puppies_/$puppyId")({
  beforeLoad: ({ params }) => { if (!findPuppy(puppies, params.puppyId)) throw notFound(); },
  head: ({ params }) => {
    const puppy = findPuppy(puppies, params.puppyId);
    if (!puppy) return { meta: [{ title: "Puppy not found — Golden Sunny Tail" }, { name: "robots", content: "noindex" }] };
    const title = `${puppy.name} — ${puppy.sex} Golden Retriever Puppy | Golden Sunny Tail`;
    const description = `Meet ${puppy.name}, a ${puppy.sex.toLowerCase()} Golden Retriever puppy listed at ${puppy.age} for ${puppy.price}. View photos, temperament and health-care details; confirm availability.`;
    const url = `https://www.sunnytailadoption.com/puppies/${puppy.id}`;
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:url", content: url }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: url }], scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "Product", name: `${puppy.name} — Golden Retriever puppy`, description, url, offers: { "@type": "Offer", price: puppy.price.replace(/[^\d.]/g, ""), priceCurrency: "USD", availability: puppy.status === "Available" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", url } }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.sunnytailadoption.com/" }, { "@type": "ListItem", position: 2, name: "Our Puppies", item: "https://www.sunnytailadoption.com/puppies" }, { "@type": "ListItem", position: 3, name: puppy.name, item: url }] }] }) }] };
  },
  component: PuppyPage,
  notFoundComponent: () => <section className="mx-auto max-w-6xl px-5 py-16"><h1 className="text-3xl">Puppy not found</h1><Link to="/puppies">Browse our puppies</Link></section>,
});
function PuppyPage() {
  const { puppyId } = Route.useParams(); const puppy = findPuppy(puppies, puppyId);
  if (!puppy) return null;
  return <><section className="mx-auto max-w-6xl px-5 py-12"><nav aria-label="Breadcrumb" className="mb-8 text-sm"><Link to="/">Home</Link> / <Link to="/puppies">Our Puppies</Link> / {puppy.name}</nav><div className="grid items-start gap-10 lg:grid-cols-2"><img src={puppy.image} alt={`${puppy.name}, ${puppy.color} Golden Retriever puppy`} width={900} height={900} fetchPriority="high" className="aspect-square w-full rounded-3xl object-cover" /><div><p className="text-sm font-semibold text-primary">{puppy.status}</p><h1 className="mt-3 text-5xl">Meet {puppy.name}</h1><p className="mt-4 text-xl">{puppy.price}</p><p className="mt-3 text-muted-foreground">{puppy.sex} · {puppy.age} · {puppy.color} · {puppy.weight}</p><p className="mt-6 leading-relaxed text-muted-foreground">{puppy.description}</p><p className="mt-4 text-sm">Temperament: {puppy.temperament.join(", ")}</p><p className="mt-6 text-sm text-muted-foreground">Ask to arrange a visit or video call to see {puppy.name} with the mother before paying. Confirm current availability and written terms directly with us.</p><div className="mt-6"><ContactActions /></div></div></div></section>
    <section aria-labelledby="puppy-health-title" className="mx-auto max-w-6xl px-5 pb-12">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
        <p className="text-sm font-semibold text-primary">A healthy start together</p>
        <h2 id="puppy-health-title" className="mt-2 text-3xl">Health &amp; care for {puppy.name}</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{puppy.name} is listed at {puppy.age}. Confirm the current age and latest health information with us before making arrangements to bring {puppy.name} home.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="text-xl">Health information &amp; records</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">We will share the health information and any available vaccination or deworming records for {puppy.name}, and disclose known health concerns before pickup or delivery. Ask about the latest veterinary examination and any care still due.</p>
          </div>
          <div>
            <h3 className="text-xl">Care for this puppy stage</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">For a puppy listed at {puppy.age}, ask your veterinarian to review the vaccination and parasite-prevention plan using the actual records. Discuss feeding, safe socialisation and activity suited to {puppy.name}’s individual development.</p>
          </div>
          <div>
            <h3 className="text-xl">Your first checkup &amp; guarantee</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">Arrange a licensed veterinary examination within 72 hours of receiving {puppy.name}. Our health guarantee provides a purchase-price refund upon return for a vet-confirmed serious illness present before transfer, subject to the full written terms.</p>
            <Link to="/adoption" hash="health-guarantee" className="mt-3 inline-block font-medium text-primary underline underline-offset-4">Read our health guarantee</Link>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">The listed age is not a medical assessment. Once paid, the current health details and request the written terms will be shared.</p>
      </div>
    </section>
    <AdoptionProcess /><section id="order-form" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-16"><h2 className="mb-6 text-3xl">Order request for {puppy.name}</h2><OrderForm puppyId={puppy.id} /></section></>;
}
