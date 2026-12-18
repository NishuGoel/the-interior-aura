<script lang="ts">
	import { base } from '$app/paths';
	import { collections } from '$lib/data/company';
	import { t } from '$lib/i18n';
	import { reveal } from '$lib/actions/reveal';
	import CategoryStrip from '$lib/components/CategoryStrip.svelte';
</script>

<svelte:head>
	<title>The Collections — The Interior Aura</title>
	<meta
		name="description"
		content="Floorings, wallpapers, wall panels, window blinds, carpets, deckings, false ceilings, glass films and wall paints — carefully sourced from trusted makers, in Gurugram, India."
	/>
</svelte:head>

<section class="page-hero">
	<div class="aura" aria-hidden="true"></div>
	<div class="wrap">
		<span class="eyebrow">{$t('rooms.eyebrow', 'The anatomy of a room')}</span>
		<h1>{$t('colspage.pre', 'The')} <em>{$t('colspage.em', 'collections')}</em>.</h1>
		<p class="lede">
			{$t(
				'rooms.intro',
				'A considered interior is built outward in layers — the plane underfoot, the walls that frame it, the ceiling few think to dress, and the softness that makes it a home. We make each one, so the layers meet rather than merely coexist.'
			)}
		</p>
	</div>
</section>

<CategoryStrip />

<section class="section plaster tight">
	<div class="wrap">
		{#each collections as c, i}
			<article class="entry {i % 2 === 1 ? 'flip' : ''}" use:reveal>
				<div class="entry-media">
					<a href="{base}/collections/{c.slug}">
						<div class="plate">
							{#if c.image}
							<img class="scene" src="{base}{c.image}" alt={c.title} loading="lazy" />
						{:else}
							<div class="scene {c.scene}" aria-hidden="true"></div>
						{/if}
							<div class="shade" aria-hidden="true"></div>
							<span class="plno">{$t(`col.${c.slug}.pl`, c.plate)}</span>
						</div>
					</a>
				</div>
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
