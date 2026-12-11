/**
 * Treatment descriptions explain the method, not promised health outcomes.
 * Definitions checked against:
 * - https://www.osteopathy.org.uk/for-patients/about-osteopathy/what-is-osteopathy/
 * - https://www.nccih.nih.gov/health/acupuncture-effectiveness-and-safety
 * - https://www.cancer.gov/publications/dictionaries/cancer-terms/def/moxibustion
 * - https://www.hss.edu/health-library/move-better/kinesiology-tape
 * - https://www.cancer.gov/publications/dictionaries/cancer-terms/def/auricular-acupuncture
 */
export interface Service {
	title: string;
	/** Hanzi label (decorative accent). Review with a native speaker. */
	hanzi: string;
	image: string;
	description: string;
}

export const SERVICES: Service[] = [
	{
		title: "Osteopatía",
		hanzi: "正骨",
		image: "/images/osteopatia.jpg",
		description: "Técnicas manuales de valoración y tratamiento.",
	},
	{
		title: "Acupuntura",
		hanzi: "针灸",
		image: "/images/acupuntura.jpg",
		description: "Estimulación de puntos con agujas finas.",
	},
	{
		title: "Moxibustión",
		hanzi: "艾灸",
		image: "/images/moxibustion.jpg",
		description: "Aplicación de calor con moxa en puntos seleccionados.",
	},
	{
		title: "Vendaje neuromuscular",
		hanzi: "贴扎",
		image: "/images/vendaje.jpg",
		description: "Vendaje elástico que acompaña el movimiento.",
	},
	{
		title: "Auriculopuntura",
		hanzi: "耳针",
		image: "/images/auriculopuntura.jpg",
		description: "Estimulación de puntos específicos del pabellón auricular.",
	},
];
