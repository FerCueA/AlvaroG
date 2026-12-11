const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Reveals visual elements and section markers once, using the browser's native
 * IntersectionObserver. Content stays visible when motion is reduced or the
 * API is unavailable.
 */
export function initMotion(): void {
	const markers = document.querySelectorAll<HTMLElement>("[data-meridian]");
	const isDesktop = window.matchMedia("(min-width: 768px)").matches;
	const reveals = isDesktop ? document.querySelectorAll<HTMLElement>("[data-reveal]") : [];
	const targets = [...markers, ...reveals];

	if (targets.length === 0) return;

	if (window.matchMedia(REDUCED_MOTION).matches || !("IntersectionObserver" in window)) {
		targets.forEach((target) => target.classList.add("is-visible"));
		return;
	}

	document.documentElement.classList.add("motion-ready");

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add("is-visible");
				observer.unobserve(entry.target);
			});
		},
		{ rootMargin: "0px 0px -12% 0px", threshold: 0.2 },
	);

	targets.forEach((target) => observer.observe(target));
}
