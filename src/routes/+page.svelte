<script lang="ts">
	import { base } from '$app/paths';
	import { collections, heroImage, atelierImage } from '$lib/data/company';

	// Categories without their own collection page lead to the enquiry form.
	const categories = [
		{ name: 'Floorings', term: 'Underfoot', href: '/collections/flooring' },
		{ name: 'Wallpapers', term: 'Pattern & colour', href: '/collections/walls' },
		{ name: 'Wall Panels', term: 'Texture & depth', href: '/collections/walls' },
		{ name: 'Window Blinds', term: 'Light, controlled', href: '/enquire' },
		{ name: 'Carpet Floorings', term: 'The soft layer', href: '/collections/carpets' },
		{ name: 'Deckings', term: 'Outdoors', href: '/collections/flooring' },
		{ name: 'False Ceilings', term: 'The fifth wall', href: '/collections/ceilings' },
		{ name: 'Glass Films', term: 'Privacy & glow', href: '/enquire' },
		{ name: 'Wall Paints & Textures', term: 'Colour & finish', href: '/enquire' }
	];
	import { t } from '$lib/i18n';
	import { reveal } from '$lib/actions/reveal';
</script>

<svelte:head>
	<title>The Interior Aura — Surfaces, considered</title>
	<meta
		name="description"
		content="The Interior Aura — interior surfaces, considered. Flooring, walls, ceilings and soft layers, carefully sourced from trusted makers and expertly fitted."
	/>
</svelte:head>

<!-- Hero -->
<section class="hero">
	<div class="aura" aria-hidden="true"></div>
	<div class="wrap">
		<div class="grid">
			<div>
				<span class="eyebrow">{$t('hero.eyebrow', 'Interior surfaces · Studio since 2022')}</span>
				{#if $t('hero.h1.pre', 'Every room') === 'Every room'}
					<h1>Every room<br />has an <em>aura</em>.</h1>
				{:else}
					<h1>{$t('hero.h1.pre', 'Every room')}<br /><em>{$t('hero.h1.em', 'has an aura.')}</em></h1>
				{/if}
				<p class="lede">
					{$t(
						'hero.lede',
						"We bring you the surfaces that hold it — flooring, walls, ceilings and the soft layer — carefully sourced from trusted makers and fitted with attention to every edge."
					)}
				</p>
				<div class="hero-actions">
					<a href="{base}/collections" class="btn btn-solid">{$t('hero.cta1', 'View the collections')}</a>
					<a href="{base}/enquire" class="btn btn-line">{$t('hero.cta2', 'Book a consultation')}</a>
				</div>
			</div>
			<div use:reveal>
				<div class="plate">
					<img class="scene" src="{base}{heroImage}" alt="A composed interior by The Interior Aura" />
					<div class="shade" aria-hidden="true"></div>
					<span class="plno">Pl. 01</span>
					<span class="cap">{$t('hero.cap', 'A room composed in full — floor to ceiling.')}</span>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Provenance strip -->
<div class="prov">
	<div class="wrap">
		<div class="row">
			<span>{$t('prov.1.pre', 'Sourced from')} <b>{$t('prov.1.b', 'trusted makers')}</b></span>
			<span>{$t('prov.2.pre', 'Chosen for')} <b>{$t('prov.2.b', 'quality')}</b></span>
			<span>{$t('prov.3.pre', 'Delivered & fitted')} <b>{$t('prov.3.b', 'with care')}</b></span>
			<span>{$t('prov.4.pre', 'Serving')} <b>{$t('prov.4.b', 'Delhi NCR')}</b></span>
		</div>
	</div>
</div>

<!-- Category directory — everything we supply, drifting past; pauses on hover -->
<nav class="directory" aria-label={$t('dir.eyebrow', 'Go straight to')}>
	<div class="track">
		{#each [0, 1] as copy}
			{#each categories as c, i}
				<a href="{base}{c.href}" aria-hidden={copy === 1} tabindex={copy === 1 ? -1 : undefined}>
					<div class="no">{String(i + 1).padStart(2, '0')}</div>
					<div class="nm">{c.name}</div>
					<div class="tm">{c.term}</div>
				</a>
			{/each}
		{/each}
	</div>
</nav>

<!-- Collections / the layers -->
<section class="section plaster" id="collections">
	<div class="wrap">
		<div class="layers-head" use:reveal>
			<div class="statement">
				<span class="eyebrow dim" style="display:block;margin-bottom:18px;"
					>{$t('rooms.eyebrow', 'The anatomy of a room')}</span
				>
				<h2>{$t('rooms.h2', 'A room is composed, not decorated.')}</h2>
			</div>
			<p class="intro-p">
				{$t(
					'rooms.intro',
					'A considered interior is built outward in layers — the plane underfoot, the walls that frame it, the ceiling few think to dress, and the softness that makes it a home. We make each one, so the layers meet rather than merely coexist.'
				)}
			</p>
		</div>

		{#each collections as c, i}
			<article class="entry {i % 2 === 1 ? 'flip' : ''}" use:reveal>
				<a class="entry-media" href="{base}/collections/{c.slug}" tabindex="-1" aria-hidden="true" style="display:block;">
					<div class="plate">
						<img class="scene" src="{base}{c.image}" alt={c.title} loading="lazy" />
						<div class="shade" aria-hidden="true"></div>
						<span class="plno">{$t(`col.${c.slug}.pl`, c.plate)}</span>
					</div>
				</a>
				<div class="entry-body">
					<span class="layer-no">{$t(`col.${c.slug}.layer`, c.layerNo)}</span>
					<h3><a href="{base}/collections/{c.slug}">{$t(`col.${c.slug}.title`, c.title)}</a></h3>
					<div class="term">{$t(`col.${c.slug}.term`, c.term)}</div>
					<p class="desc">{$t(`col.${c.slug}.desc`, c.description)}</p>
					<div class="kinds">{$t(`col.${c.slug}.kinds`, c.kinds)}</div>
					<a href="{base}/collections/{c.slug}" class="link-more">
						<span>{$t(`col.${c.slug}.more`, `Discover ${c.title.toLowerCase()}`)}</span>
						<span class="ln"></span>
					</a>
				</div>
			</article>
		{/each}
	</div>
</section>

<!-- Choosing, made simple -->
<section class="section plaster tight" id="compare" style="border-top:1px solid var(--line-dark);">
	<div class="wrap">
		<div class="layers-head" style="margin-bottom:0;" use:reveal>
			<div class="statement">
				<span class="eyebrow dim" style="display:block;margin-bottom:18px;"
					>{$t('cmp.eyebrow', 'Choosing, made simple')}</span
				>
				<h2 style="font-size:clamp(32px,4.2vw,58px);">{$t('cmp.h2', 'Which floor suits your room?')}</h2>
			</div>
			<p class="intro-p">
				{$t(
					'cmp.intro',
					'Four ways to a beautiful floor — set side by side, so you know what to ask for within a minute. The rest we settle with samples, in your home.'
				)}
			</p>
		</div>
		<div class="compare-wrap" use:reveal>
			<table class="compare">
				<thead>
					<tr>
						<th></th>
						<th>{$t('cmp.lam', 'Laminate wood')}</th>
						<th>{$t('cmp.spc', 'SPC stone-composite')}</th>
						<th>{$t('cmp.lvt', 'PVC adhesive flooring')}</th>
						<th>{$t('cmp.pat', 'Herringbone & chevron')}</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<th>{$t('cmp.r1', 'Waterproof')}</th>
						<td>{$t('cmp.lam.1', 'Splash-resistant')}</td>
						<td><b>{$t('cmp.spc.1', 'Fully waterproof')}</b></td>
						<td><b>{$t('cmp.lvt.1', 'Fully waterproof')}</b></td>
						<td>{$t('cmp.pat.1', 'Splash-resistant')}</td>
					</tr>
					<tr>
						<th>{$t('cmp.r2', 'Feel underfoot')}</th>
						<td>{$t('cmp.lam.2', 'Warm, like wood')}</td>
						<td>{$t('cmp.spc.2', 'Firm and quiet')}</td>
						<td>{$t('cmp.lvt.2', 'Soft and silent')}</td>
						<td>{$t('cmp.pat.2', 'Warm, like wood')}</td>
					</tr>
					<tr>
						<th>{$t('cmp.r3', 'Best for')}</th>
						<td>{$t('cmp.lam.3', 'Bedrooms, living rooms')}</td>
						<td>{$t('cmp.spc.3', 'Kitchens, baths, rentals')}</td>
						<td>{$t('cmp.lvt.3', "Children's rooms, offices")}</td>
						<td>{$t('cmp.pat.3', 'Formal, considered rooms')}</td>
					</tr>
					<tr>
						<th>{$t('cmp.r4', 'From')}</th>
						<td class="from">₹120 / sq ft</td>
						<td class="from">₹160 / sq ft</td>
						<td class="from">₹40 / sq ft</td>
						<td class="from">₹180 / sq ft</td>
					</tr>
				</tbody>
			</table>
		</div>
		<div style="margin-top:50px;" use:reveal>
			<a href="{base}/collections/flooring" class="link-more">
				<span>{$t('col.flooring.more', 'Discover flooring')}</span>
				<span class="ln"></span>
			</a>
		</div>
	</div>
</section>

<!-- The Studio -->
<section class="section atelier" id="atelier">
	<div class="aura" aria-hidden="true" style="opacity:.6;"></div>
	<div class="wrap">
		<div class="atelier-grid">
			<div use:reveal>
				<div class="plate">
					<img class="scene" src="{base}{atelierImage}" alt="Carpet being fitted by The Interior Aura team" loading="lazy" />
					<div class="shade" aria-hidden="true"></div>
					<span class="plno">{$t('at.pl', 'Pl. 06 — The Studio, Gurugram')}</span>
					<span class="cap">{$t('at.cap', 'Where surfaces are sourced, selected and checked.')}</span>
				</div>
			</div>
			<div use:reveal>
				<span class="eyebrow" style="display:block;margin-bottom:20px;"
					>{$t('at.eyebrow', 'The Studio · Gurugram, India')}</span
				>
				<h2>{$t('at.h2.1', 'Chosen with care,')}<br />{$t('at.h2.2', 'by people who know the material.')}</h2>
				<p>
					{$t(
						'at.p1',
						'Our studio in Gurugram holds the knowledge that marketplaces flatten — how a finish wears, how a pattern sits on a wall, how to make the ornate feel effortless. It is the freedom to choose something considered, and the discipline to fit it well.'
					)}
				</p>
				<p>
					{$t(
						'at.p2',
						'From that single studio we source, select and quality-check every surface before it reaches you — for homes across India, and ready for the world beyond.'
					)}
				</p>
				<div class="marks">
					<div class="m"><div class="k">2022</div><div class="l">{$t('at.m1', 'Studio established')}</div></div>
					<div class="m"><div class="k">4</div><div class="l">{$t('at.m2', 'Surface collections')}</div></div>
					<div class="m"><div class="k">∞</div><div class="l">{$t('at.m3', 'Bespoke, on request')}</div></div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- The Heritage Edit -->
<section class="feature" id="heritage">
	<div class="scene-fill" aria-hidden="true"></div>
	<div class="wrap">
		<div class="inner" use:reveal>
			<span class="eyebrow">{$t('ft.eyebrow', 'The Heritage Edit')}</span>
			<h2 style="margin-top:18px;">
				{$t('ft.h2.pre', 'Ornament, made')} <em>{$t('ft.h2.em', 'livable')}</em>{$t('ft.h2.post', '.')}
			</h2>
			<p>
				{$t(
					'ft.p',
					"Richly finished panelling, jewel-toned papers and gilded detail drawn from India's decorative traditions — re-cut for the proportion and restraint a modern room asks for. Opulence you can actually live in."
				)}
			</p>
			<a href="{base}/enquire" class="btn btn-solid">{$t('ft.cta', 'Request the lookbook')}</a>
		</div>
	</div>
</section>

<!-- Questions, answered -->
<section class="section plaster tight" id="faq">
	<div class="wrap">
		<div use:reveal>
			<span class="eyebrow dim" style="display:block;margin-bottom:18px;"
				>{$t('faq.eyebrow', 'Good to know')}</span
			>
			<h2 style="font-size:clamp(32px,4.2vw,58px); max-width:16ch;">
				{$t('faq.h2', 'Questions, answered honestly.')}
			</h2>
		</div>
		<div class="faq" style="margin-top:60px;" use:reveal>
			<details>
				<summary>{$t('faq.q1', 'Where do you deliver and install?')}<span class="ind">+</span></summary>
				<p class="ans">
					{$t(
						'faq.a1',
						'Across Gurgaon, Faridabad, Manesar, Sohna and the wider Delhi NCR — material and installation from one hand. For projects beyond India, write to theinterioraura@gmail.com.'
					)}
				</p>
			</details>
			<details>
				<summary>{$t('faq.q2', 'Is doorstep sampling really free?')}<span class="ind">+</span></summary>
				<p class="ans">
					{$t(
						'faq.a2',
						'Yes. We bring physical samples to your home or office, so you judge the material in the room it will live in. No charge, no obligation.'
					)}
				</p>
			</details>
			<details>
				<summary>{$t('faq.q3', 'Do prices include installation?')}<span class="ind">+</span></summary>
				<p class="ans">
					{$t(
						'faq.a3',
						'Our quotes are all-inclusive for the room — material, fitting and finishing. The "from" rates you see are starting material rates; we will always quote the room, not the brochure.'
					)}
				</p>
			</details>
			<details>
				<summary>{$t('faq.q4', 'How long does fitting take?')}<span class="ind">+</span></summary>
				<p class="ans">
					{$t(
						'faq.a4',
						'Most single rooms are finished in a day; whole homes take two to five days depending on the layers involved. We confirm the schedule with your estimate.'
					)}
				</p>
			</details>
			<details>
				<summary>{$t('faq.q5', 'Can you make something bespoke?')}<span class="ind">+</span></summary>
				<p class="ans">
					{$t(
						'faq.a5',
						'Yes — wallpaper printed from your artwork, feature ceilings, heritage panelling. A photograph or a sketch is enough to begin.'
					)}
				</p>
			</details>
			<details>
				<summary>{$t('faq.q6', 'Do you work with trade and projects?')}<span class="ind">+</span></summary>
				<p class="ans">
					{$t(
						'faq.a6',
						'Yes — we supply and fit for builders, designers and commercial projects. Write to theinterioraura@gmail.com; we reply within 24 hours.'
					)}
				</p>
			</details>
		</div>
		<div style="margin-top:56px;" use:reveal>
			<a href="{base}/enquire" class="btn btn-ink">{$t('nav.enquire', 'Enquire')}</a>
		</div>
	</div>
</section>
