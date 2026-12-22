import { lang } from "next/root-params";
import { StripeLink } from "@/components/StripeTransition";
import { getDictionary } from "@/lib/dictionaries";

export default async function NotFound() {
  const { ui, lang: known } = getDictionary(await lang());
  return (
    <main id="content" className="lost">
      <title>{ui.notFoundTitle}</title>
      <h1>{ui.notFoundTitle}</h1>
      <StripeLink className="pill" href={`/${known}`}>
        {ui.notFoundLink}
      </StripeLink>
    </main>
  );
}
