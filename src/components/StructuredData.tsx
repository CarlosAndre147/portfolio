import type { Dictionary, Project } from "@/lib/dictionaries/types";
import { structuredData } from "@/lib/structured-data";

export default function StructuredData({ dict, project }: { dict: Dictionary; project?: Project }) {
  // O "<" escapado impede que um texto feche a tag do script.
  const json = JSON.stringify(structuredData(dict, project)).replaceAll("<", "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
