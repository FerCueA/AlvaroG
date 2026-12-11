import type { APIRoute } from "astro";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
	const sitemap = new URL("/sitemap.xml", SITE.url).href;

	return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
