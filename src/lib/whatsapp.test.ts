import { describe, expect, it } from "vitest";
import { SITE } from "./site";
import { WHATSAPP_MESSAGES, whatsappUrl } from "./whatsapp";

describe("whatsappUrl", () => {
	it("uses the configured number and default reservation message", () => {
		const url = new URL(whatsappUrl());

		expect(url.origin).toBe("https://wa.me");
		expect(url.pathname).toBe(`/${SITE.whatsappNumber}`);
		expect(url.searchParams.get("text")).toBe(WHATSAPP_MESSAGES.reservation);
	});

	it("encodes custom messages without losing accents or punctuation", () => {
		const message = "Hola Álvaro, ¿tienes cita para osteopatía?";
		const url = new URL(whatsappUrl(message));

		expect(url.searchParams.get("text")).toBe(message);
	});

	it("builds the existing treatment and plan message templates", () => {
		expect(WHATSAPP_MESSAGES.treatment("Acupuntura")).toContain("Acupuntura");
		expect(WHATSAPP_MESSAGES.plan("Bono 3 sesiones")).toContain("Bono 3 sesiones");
	});
});
