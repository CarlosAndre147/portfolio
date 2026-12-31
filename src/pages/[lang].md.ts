import type { APIRoute, InferGetStaticPropsType } from "astro";
import { langPaths } from "@/lib/cases";
import { homeMarkdown, textResponse } from "@/lib/markdown";

export const getStaticPaths = langPaths;
type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props }) => textResponse(homeMarkdown(props.lang), "markdown");