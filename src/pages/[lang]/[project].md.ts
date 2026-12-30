import type { APIRoute, InferGetStaticPropsType } from "astro";
import { pageMarkdown, textResponse } from "@/lib/markdown";
import { projectPaths } from "@/lib/paths";

export const getStaticPaths = projectPaths;
type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props }) => textResponse(pageMarkdown(props.dict, props.project), "markdown");
