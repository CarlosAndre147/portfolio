import type { APIRoute, InferGetStaticPropsType } from "astro";
import { llmsIndex, textResponse } from "@/lib/markdown";
import { langPaths } from "@/lib/paths";

export const getStaticPaths = langPaths;
type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props }) => textResponse(llmsIndex(props.dict), "plain");
