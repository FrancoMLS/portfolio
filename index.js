const copyBtn = document.getElementById('copy-btn');
			const emailText = document.getElementById('email-text').textContent;

			copyBtn.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(emailText);

				// Guardamos el HTML original (ícono + "Copiar")
				const originalHTML = copyBtn.innerHTML;

				// Cambiamos el estado del botón a "¡Copiado!" con un tilde
				copyBtn.innerHTML = `
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<polyline points="20 6 9 17 4 12"/>
				</svg>
				<span>¡Copiado!</span>
				`;
				copyBtn.classList.add('copied');

				// Después de 2 segundos vuelve a su estado normal
				setTimeout(() => {
				copyBtn.innerHTML = originalHTML;
				copyBtn.classList.remove('copied');
				}, 2000);

			} catch (err) {
				console.error('No se pudo copiar el correo:', err);
			}
			});

			const contactForm = document.getElementById('contact-form');
	const formStatus = document.getElementById('form-status');
	const submitBtn = document.getElementById('submit-btn');

	contactForm.addEventListener('submit', async (e) => {
		e.preventDefault();
		submitBtn.disabled = true;
		const originalBtnHTML = submitBtn.innerHTML;
		submitBtn.innerHTML = '<span>Enviando...</span>';
		formStatus.textContent = '';

		const formData = new FormData(contactForm);

		try {
			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				body: formData
			});
			const data = await response.json();

			if (data.success) {
				formStatus.textContent = '¡Mensaje enviado! Te responderé pronto.';
				formStatus.style.color = '#14b8a6';
				contactForm.reset();
			} else {
				formStatus.textContent = 'No se pudo enviar. Probá de nuevo.';
				formStatus.style.color = '#f87171';
			}
		} catch (err) {
			formStatus.textContent = 'Error de conexión. Intentá más tarde.';
			formStatus.style.color = '#f87171';
		} finally {
			submitBtn.disabled = false;
			submitBtn.innerHTML = originalBtnHTML;
		}
	});