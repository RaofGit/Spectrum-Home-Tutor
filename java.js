// JavaScript for Filtering Reviews by City Dynamically
// Review Filtering
document.addEventListener('DOMContentLoaded', function() {

    const filterButtons = document.querySelectorAll('.filter-btn');
    const reviewCards = document.querySelectorAll('.review-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {

            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const selectedCity = this.getAttribute('data-city');

            reviewCards.forEach(card => {
                const cardCity = card.getAttribute('data-city');

                if (selectedCity === 'all' || selectedCity === cardCity) {
                    card.style.display = 'block';

                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);

                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';

                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

});


// WhatsApp Return Redirect
function checkWhatsAppReturn() {

    if (
        sessionStorage.getItem('spectrum_whatsapp_pending') === '1' &&
        document.visibilityState === 'visible'
    ) {
        sessionStorage.removeItem('spectrum_whatsapp_pending');

        window.location.replace(
            'https://spectrumhometutors.com/thankyou.html'
        );
    }
}

document.addEventListener('visibilitychange', checkWhatsAppReturn);
window.addEventListener('focus', checkWhatsAppReturn);
window.addEventListener('pageshow', checkWhatsAppReturn);


// WhatsApp Form Submission
function sendToWhatsApp() {

    const parentName = document.getElementById('parent-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const studentClass = document.getElementById('student-class').value.trim();
    const city = document.getElementById('city').value;
    const area = document.getElementById('area').value.trim();
    const tutorPref = document.getElementById('tutor-preference').value;

    // Validation
    if (!parentName || !phone || !studentClass || !city || !area || !tutorPref) {
        alert("Please fill out all fields before sending via WhatsApp.");
        return;
    }

    // Create WhatsApp Message
    const message =
        "*New Demo Registration - Spectrum Home Tutor*\n\n" +
        "*Parent's Name:* " + parentName + "\n" +
        "*Phone/WhatsApp:* " + phone + "\n" +
        "*Child's Class:* " + studentClass + "\n" +
        "*City:* " + city + "\n" +
        "*Area/Location:* " + area + "\n" +
        "*Tutor Preference:* " + tutorPref;

    const whatsappNumber = "923127343373";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    // GTM Tracking Event
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        event: 'form_whatsapp_submit'
    });

    // Remember that user is going to WhatsApp
    sessionStorage.setItem('spectrum_whatsapp_pending', '1');

    // Open WhatsApp
    const whatsappWindow = window.open(whatsappURL, '_blank');

    // Fallback if popup is blocked
    if (!whatsappWindow) {
        window.location.href = whatsappURL;
    }
}
