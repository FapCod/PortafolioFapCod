/**
 * Contact View Module - WhatsApp Integration
 */
export const render = () => {
    // This view is managed via physical Contacto.html
    return '';
};

export const init = () => {
    console.log('--- [Contacto] Initializing WhatsApp Form Listener ---');

    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Capture data
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const message = document.getElementById('contact-message').value;

        // Validations (handled by HTML5 required, but double check)
        if (!name || !email || !message) return;

        // WhatsApp number: +51 964972584
        const phoneNumber = '51964972584';

        // Construct Message
        const text = `Hola FapCod, mi nombre es ${name}.\n` +
            `Mi email es: ${email}\n\n` +
            `Consulta:\n${message}`;

        // Create WhatsApp URL
        const encodedText = encodeURIComponent(text);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

        // Premium Experience: Visual feedback before redirect
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<span class="animate-pulse">REDIRECCIONANDO A WHATSAPP...</span>';
        btn.disabled = true;

        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 1000);
    });
};
