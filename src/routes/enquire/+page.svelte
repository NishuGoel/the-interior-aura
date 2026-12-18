<script lang="ts">
	import { company } from '$lib/data/company';
	import { t, lang } from '$lib/i18n';

	let name = $state('');
	let phone = $state('');
	let email = $state('');
	let region = $state('India');
	const interests = [
		'Floorings',
		'Wallpapers',
		'Wall Panels',
		'Window Blinds',
		'Carpet Floorings',
		'Deckings',
		'False Ceilings',
		'Glass Films',
		'Wall Paints & Textures',
		'Other'
	];
	let interest = $state(interests[0]);
	let message = $state('');
	let sent = $state('');

	let sending = $state(false);
	let honey = $state(''); // hidden field: bots fill it, people don't

	const details = () =>
		`Enquiry: ${interest}\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nLocation: ${region}\n\n${message}`;
	const waHref = $derived(
		`https://wa.me/${company.phone.replace(/\D/g, '')}?text=${encodeURIComponent(details())}`
	);

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!name.trim() || !(phone.trim() || email.trim())) {
			sent = $t('msg.validate', 'Please add your name and a phone number or email so we can reply.');
			return;
		}
		sending = true;
		sent = '';
		try {
			// Static site: Web3Forms forwards the enquiry to the studio inbox.
			// The access key is public by design (it only allows sending to that inbox).
			const res = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				signal: AbortSignal.timeout(15000), // don't leave the visitor waiting if the service is slow
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({
					access_key: '9f8d2ea0-2bf3-4578-aa60-c7bd797a2d23',
					subject: `Enquiry: ${interest} — ${name}`,
					from_name: 'The Interior Aura website',
					botcheck: honey,
					Name: name,
					Phone: phone,
					email, // lowercase: Web3Forms uses it as the reply-to address
					Location: region,
					'Interested in': interest,
					Message: message
				})
			});
			if (!res.ok || !(await res.json()).success) throw new Error(String(res.status));
			sent = $t('msg.thanks', 'Thank you, {name}. We’ll be in touch within 24 hours.').replace(
				'{name}',
				name.split(' ')[0]
			);
		} catch {
			sent = $t(
				'msg.error',
				'Sorry, that did not send. Please try again, or use WhatsApp or call us.'
			);
		} finally {
			sending = false;
		}
	}
</script>

<svelte:head>
	<title>Enquire — The Interior Aura</title>
	<meta
		name="description"
		content="Begin with a conversation — samples, guidance and an honest estimate for flooring, walls, ceilings and soft layers."
	/>
</svelte:head>

<section class="page-hero">
	<div class="aura" aria-hidden="true"></div>
	<div class="wrap">
		<span class="eyebrow">{$t('enq.eyebrow', 'Enquire')}</span>
		<h1>{$t('enq.h2', 'Begin with a conversation.')}</h1>
		<p class="lede">
			{$t(
				'enq.intro',
				"Tell us about the room and the feeling you're after. We'll come back with samples, guidance and an honest estimate — whether it's a single wall or a whole home."
			)}
		</p>
	</div>
</section>

<section class="section plaster tight">
	<div class="wrap">
		<div class="enquire-grid">
			<div>
				<div class="contact-card" style="margin-top:0;">
					<span class="role">{$t('enq.role1', 'India · Studio & orders')}</span>
					<h3>{company.contactPerson}</h3>
					<p>{$t('enq.addr1', company.address.full)}</p>
					<p style="margin-top:6px;"><a href={company.phoneHref}>{company.phone}</a></p>
				</div>
				<div class="contact-card">
					<span class="role">{$t('enq.role2', 'Projects & international enquiries')}</span>
					<h3>{$t('enq.studio', 'The Studio')}</h3>
					<p>{$t('enq.studiodesc', 'For trade, larger projects and delivery beyond India.')}</p>
					<p style="margin-top:6px;"><a href="mailto:{company.email}">{company.email}</a></p>
				</div>
				<div class="contact-card">
					<span class="role">{$t('enq.hours', 'Hours')}</span>
					<h3 style="font-size:18px;">{company.hours}</h3>
					<p>
						{$t(
							'enq.doorstep',
							`Doorstep sampling across ${company.serviceAreas.join(', ')}.`
						)}
					</p>
				</div>
			</div>
			<div>
				<form class="enquiry" onsubmit={handleSubmit} novalidate>
					<div class="two">
						<div class="field">
							<label for="name">{$t('form.name', 'Name')}</label>
							<input id="name" name="name" type="text" bind:value={name} required />
						</div>
						<div class="field">
							<label for="phone">{$t('form.phone', 'Phone (optional)')}</label>
							<input id="phone" name="phone" type="tel" bind:value={phone} />
						</div>
					</div>
					<div class="two">
						<div class="field">
							<label for="email">{$t('form.email', 'Email (optional)')}</label>
							<input id="email" name="email" type="email" bind:value={email} />
						</div>
						<div class="field">
							<label for="region">{$t('form.location', 'Location')}</label>
							<select id="region" name="region" bind:value={region}>
								<option value="India">{$t('form.loc1', 'India')}</option>
								<option value="Europe">{$t('form.loc2', 'Europe')}</option>
								<option value="Elsewhere">{$t('form.loc3', 'Elsewhere')}</option>
							</select>
						</div>
					</div>
					<div class="field">
						<label for="interest">{$t('form.interest', 'Interested in')}</label>
						<select id="interest" name="interest" bind:value={interest}>
							{#each interests as i}
								<option value={i}>{$t(`int.${i}`, i)}</option>
							{/each}
						</select>
					</div>
					<div class="field">
						<label for="msg">{$t('form.about', 'About the room')}</label>
						<textarea
							id="msg"
							name="msg"
							rows="4"
							bind:value={message}
							placeholder={$t('form.ph', "Room, rough size, the feeling you're after, any deadline…")}
						></textarea>
					</div>
					<input type="text" name="botcheck" bind:value={honey} tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none;" />
					<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
						<button type="submit" class="btn btn-ink" disabled={sending}>
							{sending ? $t('form.sending', 'Sending…') : $t('form.send', 'Send enquiry')}
						</button>
						<a class="btn" style="border-color:#1e1813;color:#1e1813;" href={waHref} target="_blank" rel="noopener">
							{$t('form.wa', 'Or send on WhatsApp')}
						</a>
					</div>
					<p class="sent" role="status" aria-live="polite">{sent}</p>
					<p class="form-note">{$t('form.note', 'We reply within 24 hours.')}</p>
				</form>
			</div>
		</div>
	</div>
</section>
