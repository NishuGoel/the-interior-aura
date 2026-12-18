<script lang="ts">
	import { onMount } from 'svelte';
	import { company, categories } from '$lib/data/company';
	import { t, lang } from '$lib/i18n';

	let name = $state('');
	let phone = $state('');
	let email = $state('');
	let city = $state('');
	let quantity = $state('');
	const roles = ['Homeowner', 'Interior designer', 'Architect', 'Reseller / dealer'];
	let role = $state(roles[0]);
	const interests = [...categories.map((c) => c.name), 'Other'];
	let interest = $state(interests[0]);
	// Category links elsewhere on the site arrive as /enquire?interest=<name>.
	onMount(() => {
		const q = new URLSearchParams(location.search).get('interest');
		if (q && interests.includes(q)) interest = q;
	});
	let message = $state('');
	let sent = $state('');

	let sending = $state(false);
	let honey = $state(''); // hidden field: bots fill it, people don't

	const details = () =>
		`Enquiry: ${interest}\nName: ${name} (${role})\nPhone: ${phone}\nEmail: ${email}\nCity: ${city}\nQuantity: ${quantity}\n\n${message}`;
	const waHref = $derived(
		`https://wa.me/${company.phone.replace(/\D/g, '')}?text=${encodeURIComponent(details())}`
	);

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!name.trim() || !phone.trim() || !email.trim() || !city.trim()) {
			sent = $t('msg.validate', 'Please fill in your name, phone, email and city so we can reply.');
			return;
		}
		if (phone.replace(/\D/g, '').length < 10 || !/^\S+@\S+\.\S+$/.test(email.trim())) {
			sent = $t('msg.invalid', 'Please check your phone number and email address.');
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
					'I am a': role,
					City: city,
					Quantity: quantity,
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
							<label for="phone">{$t('form.phone', 'Phone')}</label>
							<input id="phone" name="phone" type="tel" autocomplete="tel" bind:value={phone} required />
						</div>
					</div>
					<div class="two">
						<div class="field">
							<label for="email">{$t('form.email', 'Email')}</label>
							<input id="email" name="email" type="email" autocomplete="email" bind:value={email} required />
						</div>
						<div class="field">
							<label for="city">{$t('form.city', 'City')}</label>
							<input id="city" name="city" type="text" autocomplete="address-level2" bind:value={city} required />
						</div>
					</div>
					<div class="field">
						<label for="role">{$t('form.role', 'I am a')}</label>
						<select id="role" name="role" bind:value={role}>
							{#each roles as r}
								<option value={r}>{r}</option>
							{/each}
						</select>
					</div>
					<div class="two">
						<div class="field">
							<label for="interest">{$t('form.interest', 'Interested in')}</label>
							<select id="interest" name="interest" bind:value={interest}>
								{#each interests as i}
									<option value={i}>{$t(`int.${i}`, i)}</option>
								{/each}
							</select>
						</div>
						<div class="field">
							<label for="quantity">{$t('form.quantity', 'Quantity needed')}</label>
							<input id="quantity" name="quantity" type="text" bind:value={quantity} placeholder={$t('form.qtyph', 'e.g. 450 sq ft, 3 rooms, 6 windows')} />
						</div>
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
