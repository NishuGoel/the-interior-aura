// Pricing note: flooring and walls rates (Dec 2026) and the ₹40/sq ft nylon carpet rate are confirmed by the business;
// the carpet rate also appears on the company's
// public IndiaMART listing. All other prices are indicative Gurgaon-market
// starting rates ("from ₹X") — adjust here as the business confirms its list.

export const company = {
	name: 'The Interior Aura',
	tagline: 'Surfaces, considered',
	description:
		'Interior surfaces, considered — flooring, walls, ceilings and soft layers, carefully sourced from trusted makers and expertly fitted.',
	established: 2022,
	address: {
		full: 'Tek Chand Nagar, Service lane, Sec 104, Dwarka Expressway, Gurugram'
	},
	gst: '06CENPG0052F2ZV',
	serviceAreas: ['Gurgaon', 'Faridabad', 'Manesar', 'Sohna', 'Delhi NCR'],
	contactPerson: 'Saksham Goel',
	phone: '+91 9711138899',
	phoneHref: 'tel:+919711138899',
	email: 'theinterioraura@gmail.com',
	hours: 'Tue – Sun: 11:00 AM – 7:30 PM'
};

// The nine categories shown site-wide (homepage strip, footer, enquiry form).
// Every category has its own collection page.
// `image` is the photo behind the category's tile in the moving strip; tiles without one stay plain.
export const categories: { name: string; term: string; href: string; image?: string }[] = [
	{ name: 'Floorings', term: 'Underfoot', href: '/collections/flooring', image: '/images/plate-flooring.jpg' },
	{ name: 'Wallpapers', term: 'Pattern & colour', href: '/collections/walls', image: '/images/wallpaper-designer.jpg' },
	{ name: 'Wall Panels', term: 'Texture & depth', href: '/collections/walls', image: '/images/panelling.jpg' },
	{ name: 'Window Blinds', term: 'Light, controlled', href: '/collections/blinds' },
	{ name: 'Carpet Floorings', term: 'The soft layer', href: '/collections/carpets', image: '/images/carpet-fitted.jpg' },
	{ name: 'Deckings', term: 'Outdoors', href: '/collections/deckings', image: '/images/deck.jpg' },
	{ name: 'False Ceilings', term: 'The fifth wall', href: '/collections/ceilings', image: '/images/ceiling-false.jpg' },
	{ name: 'Glass Films', term: 'Privacy & glow', href: '/collections/glass-films' },
	{ name: 'Wall Paints & Textures', term: 'Colour & finish', href: '/collections/paints' }
];

export interface Product {
	name: string;
	nameDe: string;
	description: string;
	descriptionDe: string;
	image: string;
	price: string;
	unit: string;
}

export interface Collection {
	slug: string;
	title: string;
	shortTitle: string;
	layerNo: string;
	plate: string;
	/** Photograph shown in this collection's plate on the home and overview pages. */
	image?: string;
	term: string;
	description: string;
	kinds: string;
	scene: 'scene-warm' | 'scene-clay' | 'scene-green' | 'scene-stone' | 'scene-soft';
	darkPlate: boolean;
	/** Enquiry-form category pre-selected from this collection's page. */
	interest?: string;
	/** Optional extra line shown under the price list. */
	note?: string;
	products: Product[];
}

export const collections: Collection[] = [
	{
		slug: 'flooring',
		title: 'Flooring',
		shortTitle: 'Flooring',
		layerNo: 'Layer i',
		plate: 'Pl. 02 — Flooring',
		image: '/images/plate-flooring.jpg',
		term: '— underfoot',
		description:
			'The plane you live on, and the one a room is judged by first. Warm, quiet, and built to last a generation.',
		kinds:
			'Real Wood · Laminate · SPC Stone Polymer Composite · PVC Adhesive Flooring — in Straight Plank, Herringbone & Chevron',
		note: 'Flooring accessories such as skirting, profiles and underlay come separately and are quoted on top of these rates.',
		scene: 'scene-warm',
		darkPlate: true,
		products: [
			{
				name: 'Real Wood, Straight Plank',
				nameDe: 'Echtholz, gerade Diele',
				description: 'Genuine wood flooring in straight plank — warm, natural and long-lived.',
				descriptionDe: 'Echtholzboden in gerader Diele — warm, natürlich und langlebig.',
				image: '/images/laminate.jpg',
				price: '₹600',
				unit: 'sq ft'
			},
			{
				name: 'Real Wood, Herringbone & Chevron',
				nameDe: 'Echtholz, Fischgrät & Chevron',
				description: 'Genuine wood laid in herringbone or chevron, for rooms that deserve ceremony.',
				descriptionDe: 'Echtholz in Fischgrät oder Chevron verlegt — für Räume mit Anspruch.',
				image: '/images/herringbone.jpg',
				price: '₹750',
				unit: 'sq ft'
			},
			{
				name: 'Laminate, Straight Plank',
				nameDe: 'Laminat, gerade Diele',
				description: 'Laminated wood-look flooring in straight plank — the practical everyday choice.',
				descriptionDe: 'Laminat in Holzoptik, gerade Diele — die praktische Wahl für jeden Tag.',
				image: '/images/laminate.jpg',
				price: '₹120',
				unit: 'sq ft'
			},
			{
				name: 'Laminate, Herringbone & Chevron',
				nameDe: 'Laminat, Fischgrät & Chevron',
				description: 'Laminated flooring in herringbone or chevron — pattern without the cost of real wood.',
				descriptionDe: 'Laminat in Fischgrät oder Chevron — Muster ohne den Preis von Echtholz.',
				image: '/images/herringbone.jpg',
				price: '₹180',
				unit: 'sq ft'
			},
			{
				name: 'SPC, Straight Plank',
				nameDe: 'SPC, gerade Diele',
				description: 'Stone polymer composite flooring — fully waterproof, with a click-lock fit.',
				descriptionDe: 'Stein-Polymer-Verbundboden — vollständig wasserfest, mit Klicksystem.',
				image: '/images/spc.jpg',
				price: '₹160',
				unit: 'sq ft'
			},
			{
				name: 'SPC, Herringbone',
				nameDe: 'SPC, Fischgrät',
				description: 'Stone polymer composite flooring laid in a herringbone pattern — waterproof, with character.',
				descriptionDe: 'Stein-Polymer-Verbundboden im Fischgrätmuster — wasserfest, mit Charakter.',
				image: '/images/spc.jpg',
				price: '₹200',
				unit: 'sq ft'
			},
			{
				name: 'PVC Adhesive Flooring',
				nameDe: 'PVC-Klebeboden',
				description: 'Glue-down PVC flooring in wood and stone looks — quiet, resilient and easy on the budget.',
				descriptionDe: 'Verklebter PVC-Boden in Holz- und Steinoptik — leise, strapazierfähig und günstig.',
				image: '/images/lvt.jpg',
				price: '₹40',
				unit: 'sq ft'
			}
		]
	},
	{
		slug: 'walls',
		title: 'Walls',
		shortTitle: 'Walls & Wallpaper',
		layerNo: 'Layer ii',
		plate: 'Pl. 03 — Walls',
		image: '/images/plate-walls.jpg',
		term: '— the vertical plane',
		description:
			'Where a room finds its character. From the barely-there to the unmistakably ornate, made to your wall and your mood.',
		kinds:
			'PVC, WPC, CPC & Charcoal Panels · CPC & WPC Sheets · Indian & Imported Wallpapers · Customised Wallpapers & Canvas · French Mouldings',
		scene: 'scene-clay',
		darkPlate: false,
		products: [
			{
				name: 'Designer PVC, WPC, CPC & Charcoal Panels',
				nameDe: 'Designer-Paneele aus PVC, WPC, CPC & Charcoal',
				description: 'Fluted, louvered and textured wall panels in a wide range of designs and finishes.',
				descriptionDe: 'Geriffelte, Lamellen- und Strukturpaneele in vielen Designs und Oberflächen.',
				image: '/images/panelling.jpg',
				price: '₹60 – ₹500',
				unit: 'sq ft'
			},
			{
				name: 'CPC & WPC Sheets',
				nameDe: 'CPC- & WPC-Platten',
				description: 'Large-format sheets for clean, seamless wall cladding.',
				descriptionDe: 'Großformatige Platten für eine saubere, fugenarme Wandverkleidung.',
				image: '/images/sheets.jpg',
				price: '₹150',
				unit: 'sq ft'
			},
			{
				name: 'Indian & Imported Wallpapers',
				nameDe: 'Indische & importierte Tapeten',
				description: 'Wallpapers from Indian and international collections — botanical, geometric, textured.',
				descriptionDe: 'Tapeten aus indischen und internationalen Kollektionen — botanisch, geometrisch, strukturiert.',
				image: '/images/wallpaper-designer.jpg',
				price: '₹70',
				unit: 'sq ft'
			},
			{
				name: 'Customised Wallpapers & Canvas',
				nameDe: 'Individuelle Tapeten & Leinwand',
				description: 'Your artwork, photograph or pattern, printed to the exact wall — on wallpaper or canvas.',
				descriptionDe: 'Ihr Motiv, Foto oder Muster, passgenau gedruckt — auf Tapete oder Leinwand.',
				image: '/images/wallpaper-custom.jpg',
				price: '₹100',
				unit: 'sq ft'
			},
			{
				name: 'French Mouldings',
				nameDe: 'Französische Zierleisten',
				description: 'Decorative wall mouldings for a classic, panelled look.',
				descriptionDe: 'Dekorative Wandleisten für einen klassischen, kassettierten Look.',
				image: '/images/mouldings.jpg',
				price: '₹100',
				unit: 'running ft'
			}
		]
	},
	{
		slug: 'ceilings',
		title: 'Ceilings',
		shortTitle: 'Ceilings',
		layerNo: 'Layer iii',
		plate: 'Pl. 04 — Ceilings',
		image: '/images/plate-ceilings.jpg',
		term: '— the fifth wall',
		description:
			'The surface most rooms forget. Dressed well, it is the difference between a space and a setting.',
		kinds: 'PVC & WPC Ceiling Panels · Decorative False Ceilings · Grid Systems · Feature Ceiling Work',
		scene: 'scene-green',
		darkPlate: true,
		products: [
			{
				name: 'Decorative False Ceilings',
				nameDe: 'Dekorative abgehängte Decken',
				description: 'Coves, trays and shadow lines — the quiet architecture overhead.',
				descriptionDe: 'Voutenlicht, Deckenspiegel und Schattenfugen — die leise Architektur über Ihnen.',
				image: '/images/ceiling-false.jpg',
				price: 'from ₹85',
				unit: 'sq ft'
			},
			{
				name: 'Feature & Cove Work',
				nameDe: 'Licht- & Voutendecken',
				description:
					'Timber-lined coves and sculpted features, drawn to the room and lit from within.',
				descriptionDe: 'Holzgefasste Vouten und skulpturale Deckenelemente, auf den Raum gezeichnet und von innen beleuchtet.',
				image: '/images/ceiling-feature.jpg',
				price: 'from ₹120',
				unit: 'sq ft'
			}
		]
	},
	{
		slug: 'carpets',
		title: 'Carpets & Textiles',
		shortTitle: 'Carpets',
		layerNo: 'Layer iv',
		plate: 'Pl. 05 — Carpets & Textiles',
		image: '/images/plate-carpets.jpg',
		term: '— the soft layer',
		description:
			'The final layer, and the one you feel. Warmth, hush and texture that turn a finished room into a lived-in one.',
		kinds:
			'Designer & Printed Carpets · Modular Carpet Tiles · Wall-to-Wall · Hand-Loom Floor Pieces',
		scene: 'scene-soft',
		darkPlate: true,
		products: [
			{
				name: 'Nylon Carpet, Fitted',
				nameDe: 'Nylonteppich, verlegt',
				description: 'The house staple — soft, even, everyday. Material and fitting included.',
				descriptionDe: 'Der Klassiker des Hauses — weich, gleichmäßig, alltagstauglich. Material und Verlegung inklusive.',
				image: '/images/carpet-fitted.jpg',
				price: '₹40',
				unit: 'sq ft'
			},
			{
				name: 'Modular Carpet Tiles',
				nameDe: 'Modulare Teppichfliesen',
				description: 'Tiles for offices and studios — replace one, not the room.',
				descriptionDe: 'Fliesen für Büros und Studios — eine austauschen statt den ganzen Raum.',
				image: '/images/carpet-tiles.jpg',
				price: 'from ₹55',
				unit: 'sq ft'
			}
		]
	},
	{
		slug: 'blinds',
		title: 'Window Blinds',
		shortTitle: 'Window Blinds',
		layerNo: 'Layer v',
		plate: 'Window Blinds',
		term: '— light, controlled',
		description:
			'The window is the room’s dimmer switch. Blinds that filter, soften or shut out the day — fitted to the frame, not the brochure.',
		kinds: 'Roller Blinds · Zebra Blinds · Venetian Blinds · Roman Blinds · Made to Measure',
		interest: 'Window Blinds',
		scene: 'scene-stone',
		darkPlate: true,
		products: []
	},
	{
		slug: 'deckings',
		title: 'Deckings',
		shortTitle: 'Deckings',
		layerNo: 'Layer vi',
		plate: 'Deckings',
		image: '/images/deck.jpg',
		term: '— outdoors',
		description:
			'Floors for the open air — terraces, balconies and gardens, built to take sun and weather without losing their warmth.',
		kinds: 'WPC Decking · Outdoor Flooring · Balcony & Terrace Decks',
		interest: 'Deckings',
		scene: 'scene-warm',
		darkPlate: true,
		products: []
	},
	{
		slug: 'glass-films',
		title: 'Glass Films',
		shortTitle: 'Glass Films',
		layerNo: 'Layer vii',
		plate: 'Glass Films',
		term: '— privacy & glow',
		description:
			'Privacy, softened light and a finished look for glass — doors, partitions and windows, applied cleanly to the pane.',
		kinds: 'Frosted Films · Decorative Films · Privacy Films',
		interest: 'Glass Films',
		scene: 'scene-soft',
		darkPlate: true,
		products: []
	},
	{
		slug: 'paints',
		title: 'Wall Paints & Textures',
		shortTitle: 'Wall Paints & Textures',
		layerNo: 'Layer viii',
		plate: 'Wall Paints & Textures',
		term: '— colour & finish',
		description:
			'Colour and finish, the oldest way to change a room. From quiet, even coats to textured walls with depth and shadow.',
		kinds: 'Interior Paints · Textured Finishes · Feature Walls',
		interest: 'Wall Paints & Textures',
		scene: 'scene-clay',
		darkPlate: false,
		products: []
	},
	{
		slug: 'spc',
		title: 'SPC Flooring (Stone Polymer Composite)',
		shortTitle: 'SPC Flooring',
		layerNo: 'Layer ix',
		plate: 'SPC Flooring',
		image: '/images/spc.jpg',
		term: '— waterproof & firm',
		description:
			'Stone polymer composite flooring — fully waterproof, firm underfoot and quiet, with a click-lock fit. Made for kitchens, baths and busy rooms.',
		kinds: 'SPC Straight Plank · SPC Herringbone · Click-Lock · Fully Waterproof',
		interest: 'Floorings',
		scene: 'scene-stone',
		darkPlate: true,
		products: [
			{
				name: 'SPC, Straight Plank',
				nameDe: 'SPC, gerade Diele',
				description: 'Stone polymer composite flooring — fully waterproof, with a click-lock fit.',
				descriptionDe: 'Stein-Polymer-Verbundboden — vollständig wasserfest, mit Klicksystem.',
				image: '/images/spc.jpg',
				price: '₹160',
				unit: 'sq ft'
			},
			{
				name: 'SPC, Herringbone',
				nameDe: 'SPC, Fischgrät',
				description: 'Stone polymer composite flooring laid in a herringbone pattern — waterproof, with character.',
				descriptionDe: 'Stein-Polymer-Verbundboden im Fischgrätmuster — wasserfest, mit Charakter.',
				image: '/images/spc.jpg',
				price: '₹200',
				unit: 'sq ft'
			}
		]
	}
];

export const heroImage = '/images/plate-hero.jpg';
export const atelierImage = '/images/plate-atelier.jpg';

export interface Service {
	name: string;
	nameDe: string;
	description: string;
	descriptionDe: string;
}

export const services: Service[] = [
	{
		name: 'Doorstep sampling',
		nameDe: 'Muster an Ihrer Tür',
		description:
			'We bring physical samples to your home or office, so you judge the material in the room it will live in.',
		descriptionDe:
			'Wir bringen physische Muster zu Ihnen nach Hause oder ins Büro — Sie beurteilen das Material im Raum, in dem es leben wird.'
	},
	{
		name: 'Measurement & estimate',
		nameDe: 'Aufmaß & Angebot',
		description:
			'Precise measurement and an honest, all-inclusive estimate before any work begins.',
		descriptionDe: 'Präzises Aufmaß und ein ehrliches Komplettangebot, bevor die Arbeit beginnt.'
	},
	{
		name: 'Fitting & installation',
		nameDe: 'Verlegung & Montage',
		description:
			'Flooring, wallpaper, panelling and ceilings — laid and finished by our own hands.',
		descriptionDe:
			'Böden, Tapeten, Paneele und Decken — verlegt und vollendet von unseren eigenen Händen.'
	},
	{
		name: 'Custom & bespoke work',
		nameDe: 'Maßanfertigung',
		description:
			'Printed wallpaper from your artwork, feature ceilings, heritage panelling — made to the room.',
		descriptionDe:
			'Bedruckte Tapeten nach Ihrem Motiv, gestaltete Decken, Heritage-Paneele — gefertigt für den Raum.'
	},
	{
		name: 'Trade & projects',
		nameDe: 'Handel & Projekte',
		description:
			'Supply and fit-out for builders, designers and commercial projects across Delhi NCR.',
		descriptionDe:
			'Lieferung und Ausbau für Bauträger, Planer und Gewerbeprojekte im Raum Delhi NCR.'
	},
	{
		name: 'Aftercare',
		nameDe: 'Nachsorge',
		description:
			'Guidance on living with each surface, and repair or refit when you need us again.',
		descriptionDe:
			'Rat für das Leben mit jeder Oberfläche — und Reparatur oder Neuverlegung, wenn Sie uns wieder brauchen.'
	}
];
