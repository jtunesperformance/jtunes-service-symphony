<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- All customer prices live in src/config/pricing.ts; quote math lives in src/lib/quote.ts (tested). Why: one place to edit, no double-charging.
- Internal business costs live only in src/config/internal-costs.server.ts and are never imported by client code. Why: must not be shown publicly.
- Service catalogue and vehicle data are plain data modules (src/data/*) rendered by shared components. Why: add vehicles/services without UI rewrites.
- Service reference expansions merge into the shared catalogue; specialist enquiry links preserve the requested service in quote notes without inventing retail prices. Why: catalogue and enquiry context stay aligned.
- Homepage service tiles render from the shared service catalogue and link to existing service pages. Why: layout changes must not create a second service source.
- Quote enquiries are written server-side (createServerFn + admin client) to quote_enquiries with honeypot and 10-minute duplicate check; table has no anon/authenticated access.
- Learning feature explanations reuse the shared service catalogue, with beginner definitions in a separate data module. Why: education stays aligned with offered services.
- Reviews are attributed, dated public-source excerpts, not live-synced ratings or invented testimonials. Why: preserve accuracy and provenance.
- The legacy warranty URL redirects permanently to service terms. Why: preserve published links without keeping the removed offer.
- The vehicle guide uses AI SDK UI-message streaming with one browser-saved conversation and a public same-origin server endpoint; the existing enquiry form remains the submission boundary. Why: keep chat guidance separate from accepted enquiries.
- The Netlify adapter loads only when NETLIFY=true (Netlify builds), replacing Nitro there; elsewhere the template defaults stay. Why: the adapter crashes config loading in the Lovable preview sandbox.
- Quote enquiries use a single-page free-text vehicle form rather than catalogue-gated steps. Why: accept any vehicle without implying verified compatibility.
