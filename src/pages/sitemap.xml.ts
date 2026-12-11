import type { APIRoute } from "astro";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
	const homepage = new URL("/", SITE.url).href;
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	<url>
		<loc>${homepage}</loc>
	</url>
</urlset>`;

	return new Response(sitemap, {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
};
