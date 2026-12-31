import type { APIRoute, InferGetStaticPropsType } from "astro";
import { casePaths } from "@/lib/cases";
import { caseMarkdown, textResponse } from "@/lib/markdown";

export const getStaticPaths = casePaths;
type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props }) => textResponse(caseMarkdown(props.item), "markdown");