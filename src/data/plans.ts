/** Pricing plans. Kept separate from markup so content is easy to edit. */
export interface Plan {
	name: string;
	price: string;
	recommended: boolean;
	desc: string;
	perks?: string[];
}

export const PLANS: Plan[] = [
	{
		name: "Sesión individual",
		price: "40 €",
		recommended: false,
		desc: "Una sesión individual.",
	},
	{
		name: "Bono 2 sesiones",
		price: "70 €",
		recommended: false,
		desc: "Dos sesiones para dar continuidad al tratamiento.",
	},
	{
		name: "Bono 3 sesiones",
		price: "105 €",
		recommended: true,
		desc: "Tres sesiones con evaluación inicial y seguimiento entre sesiones.",
		perks: [
			"3 sesiones personalizadas",
			"Evaluación inicial incluida",
			"Seguimiento entre sesiones",
			"A domicilio en Las Palmas",
			"Ahorra 15 € respecto a sesiones sueltas",
		],
	},
	{
		name: "Bono 5 sesiones",
		price: "175 €",
		recommended: false,
		desc: "Cinco sesiones para dar continuidad al tratamiento.",
	},
];
