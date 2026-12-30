import type { APIRoute, InferGetStaticPropsType } from "astro";
import { pageMarkdown, textResponse } from "@/lib/markdown";
import { langPaths } from "@/lib/paths";

export const getStaticPaths = langPaths;
type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props }) => textResponse(pageMarkdown(props.dict), "markdown");
