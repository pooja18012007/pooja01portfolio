// Tab switching logic
const tabs = document.querySelectorAll('#nav-tabs li');
const sections = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active from all tabs and sections
        tabs.forEach(t => t.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        // Activate current tab and section
        tab.classList.add('active');
        const target = tab.getAttribute('data-tab');
        document.getElementById(target).classList.add('active');
    });
});

// Contact form handling
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.name.value;

    formMessage.textContent = `Thank you, ${name}! Your message has been received.`;
    form.reset();
});
