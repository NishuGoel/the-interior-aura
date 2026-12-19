import { derived, writable } from 'svelte/store';

export type Lang = 'en' | 'de';

// English is the source text written directly in the markup; the dictionary
// only carries overrides. Keys missing from a dictionary fall back to the
// English default passed at the call site.
const dict: Record<Lang, Record<string, string>> = {
	en: {},
	de: {
		'nav.collections': 'Kollektionen',
		'nav.atelier': 'Das Atelier',
		'nav.heritage': 'Erbe',
		'nav.enquire': 'Anfragen',
		'hero.eyebrow': 'Oberflächen für Innenräume · Atelier seit 2022',
		'hero.h1.pre': 'Jeder Raum hat',
		'hero.h1.em': 'eine Aura.',
		'hero.lede':
			'Wir bringen Ihnen die Oberflächen, die sie tragen — Boden, Wände, Decken und die weiche Schicht. Sorgfältig bei ausgewählten Herstellern beschafft und mit Blick für jede Kante verlegt.',
		'hero.cta1': 'Kollektionen ansehen',
		'hero.cta2': 'Beratung vereinbaren',
		'hero.cap': 'Ein Raum, ganz komponiert — vom Boden bis zur Decke.',
		'prov.1.pre': 'Bezogen von',
		'prov.1.b': 'ausgewählten Herstellern',
		'prov.2.pre': 'Ausgewählt nach',
		'prov.2.b': 'Qualität',
		'prov.3.pre': 'Geliefert & verlegt',
		'prov.3.b': 'mit Sorgfalt',
		'prov.4.pre': 'Bereit',
		'prov.4.b': 'für die Welt',
		'rooms.eyebrow': 'Die Anatomie eines Raumes',
		'rooms.h2': 'Ein Raum wird komponiert, nicht dekoriert.',
		'rooms.intro':
			'Ein durchdachtes Interieur entsteht in Schichten — die Fläche unter den Füßen, die Wände, die sie rahmen, die Decke, an die kaum jemand denkt, und die Weichheit, die ihn zum Zuhause macht. Wir fertigen jede einzelne — damit die Schichten sich treffen, statt nur nebeneinander zu bestehen.',
		'col.flooring.title': 'Böden',
		'col.flooring.term': '— unter den Füßen',
		'col.flooring.desc':
			'Die Fläche, auf der Sie leben — und die, nach der ein Raum zuerst beurteilt wird. Warm, ruhig und gemacht für eine Generation.',
		'col.flooring.kinds':
			'Mehrschicht- & Laminatparkett · SPC-Steinverbund · Luxus-Vinyl in Fliese & Diele · wasserfeste, matte Oberflächen',
		'col.flooring.more': 'Böden entdecken',
		'col.walls.title': 'Wände',
		'col.walls.term': '— die vertikale Ebene',
		'col.walls.desc':
			'Wo ein Raum seinen Charakter findet. Vom kaum Sichtbaren bis zum unverkennbar Opulenten — gefertigt für Ihre Wand und Ihre Stimmung.',
		'col.walls.kinds':
			'Designer- & Importtapeten · PVC- & WPC-Paneele · Charcoal- & Lamellenpaneele · individuelle und royale Muster',
		'col.walls.more': 'Wände entdecken',
		'col.ceilings.title': 'Decken',
		'col.ceilings.term': '— die fünfte Wand',
		'col.ceilings.desc':
			'Die Oberfläche, die die meisten Räume vergessen. Gut gestaltet, ist sie der Unterschied zwischen einem Raum und einer Inszenierung.',
		'col.ceilings.kinds':
			'PVC- & WPC-Deckenpaneele · dekorative abgehängte Decken · Rastersysteme · gestaltete Deckenarbeiten',
		'col.ceilings.more': 'Decken entdecken',
		'col.carpets.title': 'Teppiche & Textilien',
		'col.carpets.short': 'Teppiche',
		'col.carpets.term': '— die weiche Schicht',
		'col.carpets.desc':
			'Die letzte Schicht — und die, die man spürt. Wärme, Ruhe und Textur, die aus einem fertigen Raum ein bewohntes Zuhause machen.',
		'col.carpets.kinds':
			'Designer- & bedruckte Teppiche · modulare Teppichfliesen · Auslegeware · handgewebte Bodenstücke',
		'col.carpets.more': 'Teppiche entdecken',
		'col.blinds.layer': 'Schicht v',
		'col.blinds.title': 'Jalousien & Rollos',
		'col.blinds.term': '— Licht, gelenkt',
		'col.blinds.desc':
			'Das Fenster ist der Dimmer des Raums. Jalousien und Rollos, die den Tag filtern, mildern oder aussperren — passgenau zum Rahmen gefertigt.',
		'col.blinds.kinds': 'Rollos · Zebrarollos · Jalousien · Raffrollos · nach Maß',
		'col.blinds.more': 'Jalousien entdecken',
		'col.blinds.pl': 'Jalousien & Rollos',
		'col.deckings.layer': 'Schicht vi',
		'col.deckings.title': 'Terrassendielen',
		'col.deckings.term': '— im Freien',
		'col.deckings.desc':
			'Böden für draußen — Terrassen, Balkone und Gärten, gebaut für Sonne und Wetter, ohne ihre Wärme zu verlieren.',
		'col.deckings.kinds': 'WPC-Dielen · Außenbeläge · Balkon- & Terrassendecks',
		'col.deckings.more': 'Terrassendielen entdecken',
		'col.deckings.pl': 'Terrassendielen',
		'col.glass-films.layer': 'Schicht vii',
		'col.glass-films.title': 'Glasfolien',
		'col.glass-films.term': '— Privatsphäre & Glanz',
		'col.glass-films.desc':
			'Privatsphäre, weiches Licht und ein vollendeter Look für Glas — Türen, Trennwände und Fenster, sauber auf die Scheibe aufgebracht.',
		'col.glass-films.kinds': 'Milchglasfolien · Dekorfolien · Sichtschutzfolien',
		'col.glass-films.more': 'Glasfolien entdecken',
		'col.glass-films.pl': 'Glasfolien',
		'col.paints.layer': 'Schicht viii',
		'col.paints.title': 'Wandfarben & Strukturputz',
		'col.paints.term': '— Farbe & Finish',
		'col.paints.desc':
			'Farbe und Finish — der älteste Weg, einen Raum zu verwandeln. Von ruhigen, gleichmäßigen Anstrichen bis zu Wänden mit Struktur, Tiefe und Schatten.',
		'col.paints.kinds': 'Innenfarben · Strukturoberflächen · Akzentwände',
		'col.paints.more': 'Wandfarben entdecken',
		'col.paints.pl': 'Wandfarben & Strukturputz',
		'col.spc.layer': 'Schicht ix',
		'col.spc.title': 'SPC-Boden (Stein-Polymer-Verbund)',
		'col.spc.term': '— wasserfest & fest',
		'col.spc.desc':
			'Stein-Polymer-Verbundboden — vollständig wasserfest, fest unter den Füßen und leise, mit Klicksystem. Gemacht für Küchen, Bäder und stark genutzte Räume.',
		'col.spc.kinds': 'SPC gerade Diele · SPC Fischgrät · Klicksystem · vollständig wasserfest',
		'col.spc.more': 'SPC-Böden entdecken',
		'col.spc.pl': 'SPC-Boden',
		'at.pl': 'Pl. 06 — Das Atelier, Gurugram',
		'at.cap': 'Wo Oberflächen beschafft, ausgewählt und geprüft werden.',
		'at.eyebrow': 'Das Atelier · Gurugram, Indien',
		'at.h2.1': 'Mit Sorgfalt ausgewählt —',
		'at.h2.2': 'von Menschen, die das Material kennen.',
		'at.p1':
			'Unser Atelier in Gurugram bewahrt das Wissen, das Marktplätze einebnen — wie eine Oberfläche altert, wie ein Muster auf einer Wand sitzt, wie man das Opulente mühelos wirken lässt. Es ist die Freiheit, etwas Durchdachtes auszuwählen, und die Disziplin, es gut zu verlegen.',
		'at.p2':
			'Aus diesem einen Atelier beschaffen, wählen und prüfen wir jede Oberfläche, bevor sie zu Ihnen kommt — für Zuhause in ganz Indien und bereit für die Welt darüber hinaus.',
		'at.m1': 'Atelier gegründet',
		'at.m2': 'Oberflächen-Kollektionen',
		'at.m3': 'Maßanfertigung auf Anfrage',
		'ft.eyebrow': 'Die Heritage-Edition',
		'ft.h2.pre': 'Ornament,',
		'ft.h2.em': 'bewohnbar',
		'ft.h2.post': 'gemacht.',
		'ft.p':
			'Edel verarbeitete Paneele, juwelenfarbene Tapeten und vergoldete Details aus Indiens dekorativen Traditionen — neu geschnitten für die Proportion und Zurückhaltung, die ein moderner Raum verlangt. Opulenz, in der man wirklich leben kann.',
		'ft.cta': 'Lookbook anfordern',
		'enq.eyebrow': 'Anfrage',
		'enq.h2': 'Beginnen Sie mit einem Gespräch.',
		'enq.intro':
			'Erzählen Sie uns vom Raum und vom Gefühl, das Sie suchen. Wir melden uns mit Mustern, Beratung und einer ehrlichen Einschätzung — ob für eine einzelne Wand oder ein ganzes Zuhause.',
		'enq.role1': 'Indien · Atelier & Bestellungen',
		'enq.role2': 'Projekte & internationale Anfragen',
		'enq.studio': 'Das Studio',
		'enq.studiodesc': 'Für Handel, größere Projekte und Lieferung über Indien hinaus.',
		'form.name': 'Name',
		'form.phone': 'Telefon',
		'form.email': 'E-Mail',
		'form.interest': 'Interesse an',
		'int.Floorings': 'Bodenbeläge',
		'int.Wallpapers': 'Tapeten',
		'int.Wall Panels': 'Wandpaneele',
		'int.Window Blinds': 'Jalousien & Rollos',
		'int.Carpet Floorings': 'Teppichböden',
		'int.Deckings': 'Terrassendielen',
		'int.False Ceilings': 'Abgehängte Decken',
		'int.Glass Films': 'Glasfolien',
		'int.Wall Paints & Textures': 'Wandfarben & Strukturputz',
		'int.Other': 'Sonstiges',
		'form.about': 'Über den Raum',
		'form.ph': 'Raum, ungefähre Größe, das gewünschte Gefühl, ein etwaiger Termin …',
		'form.send': 'Anfrage senden',
		'form.note': 'Wir antworten innerhalb von 24 Stunden.',
		'foot.brandp': 'Oberflächen für Innenräume, mit Bedacht — sorgfältig beschafft, fachgerecht verlegt.',
		'foot.col1h': 'Kollektionen',
		'foot.col2h': 'Das Haus',
		'foot.trade': 'Handel & Projekte',
		'foot.col3h': 'Kontakt',
		'foot.city': 'Gurugram, Indien',
		'foot.rights': 'Alle Rechte vorbehalten.',
		'col.flooring.layer': 'Schicht i',
		'col.walls.layer': 'Schicht ii',
		'col.ceilings.layer': 'Schicht iii',
		'col.carpets.layer': 'Schicht iv',
		'col.flooring.pl': 'Pl. 02 — Böden',
		'col.walls.pl': 'Pl. 03 — Wände',
		'col.ceilings.pl': 'Pl. 04 — Decken',
		'col.carpets.pl': 'Pl. 05 — Teppiche & Textilien',
		'colspage.pre': 'Die',
		'colspage.em': 'Kollektionen',
		'pieces.h2': 'Die Stücke.',
		'pieces.note':
			'Preise sind unverbindliche Startpreise und richten sich nach Design, Qualität und Menge — wir kalkulieren immer den Raum, nicht die Broschüre. Muster und Aufmaß an Ihrer Tür, ohne Kosten.',
		'other.layers': 'Die anderen Schichten',
		'price.from': 'ab',
		'unit.roll': 'Rolle',
		'atpage.pre': 'Das',
		'atpage.em': 'Atelier',
		'at.p3':
			'Gegründet 2022 als Großhandelshaus für Böden, Wände, Decken und weiche Schichten, bedienen wir Gurgaon, Faridabad, Manesar, Sohna und Delhi NCR — mit Mustern an Ihrer Tür und jeder Verlegung aus eigener Hand.',
		'atwork.eyebrow': 'So arbeiten wir',
		'atwork.h2': 'Geliefert & verlegt, mit Sorgfalt.',
		'atwork.intro':
			'Eine Oberfläche ist nur so gut wie ihre Verlegung. Jeder Auftrag geht durch dieselben Hände — vom ersten Muster an Ihrer Tür bis zur letzten vollendeten Kante.',
		'atfacts.eyebrow': 'Das Haus, im Überblick',
		'fact.nature': 'Art',
		'fact.nature.v': 'Großhandelshaus & Einzelhändler für Oberflächen',
		'fact.est': 'Gegründet',
		'fact.atelier': 'Atelier',
		'fact.serving': 'Einzugsgebiet',
		'enq.hours': 'Öffnungszeiten',
		'enq.doorstep':
			'Musterbesuche in Gurgaon, Faridabad, Manesar, Sohna und Delhi NCR — ohne Verpflichtung.',
		'msg.thanks': 'Vielen Dank, {name}. Wir melden uns innerhalb von 24 Stunden.',
		'msg.validate': 'Bitte geben Sie Namen, Telefon, E-Mail und Stadt an, damit wir antworten können.',
		'msg.error': 'Das Senden hat leider nicht geklappt. Bitte versuchen Sie es erneut oder nutzen Sie WhatsApp oder rufen Sie uns an.',
		'form.sending': 'Wird gesendet …',
		'form.wa': 'Oder per WhatsApp senden',
		'quick.wa': 'Per WhatsApp schreiben',
		'quick.call': 'Anrufen',
		'theme.light': 'Zum hellen Thema wechseln',
		'theme.dark': 'Zum dunklen Thema wechseln',
		'dir.eyebrow': 'Direkt zum Ziel',
		'cmp.eyebrow': 'Die Wahl, leicht gemacht',
		'cmp.h2': 'Welcher Boden passt zu Ihrem Raum?',
		'cmp.intro':
			'Vier Wege zu einem schönen Boden — nebeneinander gestellt, damit Sie in einer Minute wissen, wonach Sie fragen möchten. Den Rest klären wir mit Mustern bei Ihnen zu Hause.',
		'cmp.r1': 'Wasserfest',
		'cmp.r2': 'Gefühl unter den Füßen',
		'cmp.r3': 'Ideal für',
		'cmp.r4': 'Ab',
		'cmp.lam': 'Laminatparkett',
		'cmp.spc': 'SPC-Steinverbund',
		'cmp.lvt': 'Luxus-Vinyl',
		'cmp.pat': 'Fischgrät & Chevron',
		'cmp.lam.1': 'Spritzwassergeschützt',
		'cmp.lam.2': 'Warm, wie Holz',
		'cmp.lam.3': 'Schlaf- und Wohnräume',
		'cmp.spc.1': 'Vollständig wasserfest',
		'cmp.spc.2': 'Fest und ruhig',
		'cmp.spc.3': 'Küchen, Bäder, Vermietung',
		'cmp.lvt.1': 'Vollständig wasserfest',
		'cmp.lvt.2': 'Weich und leise',
		'cmp.lvt.3': 'Kinderzimmer, Büros',
		'cmp.pat.1': 'Spritzwassergeschützt',
		'cmp.pat.2': 'Warm, wie Holz',
		'cmp.pat.3': 'Repräsentative Räume',
		'faq.eyebrow': 'Gut zu wissen',
		'faq.h2': 'Fragen, ehrlich beantwortet.',
		'faq.q1': 'Wo liefern und verlegen Sie?',
		'faq.a1':
			'In Gurgaon, Faridabad, Manesar, Sohna und im gesamten Raum Delhi NCR — Material und Verlegung aus einer Hand. Für Projekte außerhalb Indiens schreiben Sie an theinterioraura@gmail.com.',
		'faq.q2': 'Ist die Musterberatung wirklich kostenlos?',
		'faq.a2':
			'Ja. Wir kommen mit physischen Mustern zu Ihnen nach Hause oder ins Büro — Sie beurteilen das Material im Raum, in dem es leben wird. Ohne Kosten, ohne Verpflichtung.',
		'faq.q3': 'Enthalten die Preise die Verlegung?',
		'faq.a3':
			'Unsere Angebote sind Komplettpreise für den Raum — Material, Verlegung und Abschlussarbeiten. Die genannten „ab“-Preise sind Startpreise für das Material; das Angebot gilt dem Raum, nicht der Broschüre.',
		'faq.q4': 'Wie lange dauert die Verlegung?',
		'faq.a4':
			'Ein einzelner Raum ist meist an einem Tag fertig; ganze Wohnungen brauchen je nach Schichten zwei bis fünf Tage. Den genauen Zeitplan nennen wir mit dem Angebot.',
		'faq.q5': 'Fertigen Sie auch nach Maß?',
		'faq.a5':
			'Ja — bedruckte Tapeten nach Ihrem Motiv, gestaltete Decken, Heritage-Paneele. Ein Foto oder eine Skizze genügt als Anfang.',
		'faq.q6': 'Arbeiten Sie mit Händlern und Projekten?',
		'faq.a6':
			'Ja, wir beliefern Bauträger, Innenarchitekten und Gewerbeprojekte. Schreiben Sie an theinterioraura@gmail.com — wir antworten innerhalb von 24 Stunden.'
	}
};

const MSG_EN: Record<string, string> = {
	'msg.thanks': 'Thank you, {name}. We’ll be in touch within 24 hours.',
	'msg.validate': 'Please fill in your name, phone, email and city so we can reply.'
};

export const lang = writable<Lang>('en');

/** `$t('key', 'English default')` — returns the active language's string. */
export const t = derived(
	lang,
	(l) =>
		(key: string, fallback: string): string =>
			l === 'en' ? (MSG_EN[key] ?? fallback) : (dict.de[key] ?? MSG_EN[key] ?? fallback)
);
