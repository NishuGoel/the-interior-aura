<script lang="ts">
	import { base } from '$app/paths';
	import { categories } from '$lib/data/company';
	import { t } from '$lib/i18n';
</script>

<!-- Category directory — everything we supply, drifting past; pauses on hover -->
<nav class="directory" aria-label={$t('dir.eyebrow', 'Go straight to')}>
	<div class="track">
		{#each [0, 1] as copy}
			{#each categories as c, i}
				<a
					href="{base}{c.href}"
					aria-hidden={copy === 1}
					tabindex={copy === 1 ? -1 : undefined}
					style={c.image ? `background-image:url('${base}${c.image}')` : undefined}
				>
					<div class="no">{String(i + 1).padStart(2, '0')}</div>
					<div class="nm">{c.name}</div>
					<div class="tm">{c.term}</div>
				</a>
			{/each}
		{/each}
	</div>
</nav>
