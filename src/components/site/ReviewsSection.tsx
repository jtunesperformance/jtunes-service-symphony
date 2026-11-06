import { ArrowUpRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GOOGLE_REVIEWS } from "@/data/reviews";

export function ReviewsSection() {
  return (
    <section className="border-y border-border bg-graphite" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="eyebrow">Customer reviews & testimonials</p><h2 id="reviews-heading" className="mt-4 text-3xl font-black uppercase md:text-4xl">In their own words.</h2></div>
          <div><p className="flex items-center gap-3"><span className="font-mono text-3xl">{GOOGLE_REVIEWS.rating.toFixed(1)}</span><span className="flex gap-1 text-warning" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span></p><p className="mt-2 text-xs text-muted-foreground">{GOOGLE_REVIEWS.count} Google reviews · checked {GOOGLE_REVIEWS.checked}</p></div>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {GOOGLE_REVIEWS.entries.map((review) => <figure key={review.name} className="border-t border-border pt-6"><p className="eyebrow text-primary">{review.service}</p><blockquote className="mt-4 max-w-xl text-lg leading-relaxed">“{review.quote}”</blockquote><figcaption className="mt-6 flex items-center justify-between gap-4"><span className="text-sm font-semibold">{review.name}</span><span className="text-xs text-muted-foreground">Google review excerpt</span></figcaption></figure>)}
        </div>
        <div className="mt-10 flex flex-wrap gap-3"><Button asChild variant="outline"><a href={GOOGLE_REVIEWS.readUrl} target="_blank" rel="noopener noreferrer">Read reviews on Google <ArrowUpRight /></a></Button><Button asChild variant="link"><a href={GOOGLE_REVIEWS.writeUrl} target="_blank" rel="noopener noreferrer">Leave a review <ArrowUpRight /></a></Button></div>
      </div>
    </section>
  );
}