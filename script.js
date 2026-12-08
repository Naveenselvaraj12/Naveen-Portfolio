
// EmailJS Configuration
(function () {
    emailjs.init({
        publicKey: "ADIEAn4DcbCx1IeH2"
    });
})();

// Contact Form Submission
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = contactForm.querySelector(
            'input[placeholder="Your Name"]'
        ).value.trim();

        const email = contactForm.querySelector(
            'input[placeholder="Your Email"]'
        ).value.trim();

        const subject = contactForm.querySelector(
            'input[placeholder="Subject"]'
        ).value.trim();

        const message = contactForm.querySelector(
            "textarea"
        ).value.trim();

        const submitButton = contactForm.querySelector("button");

        if (!name || !email || !subject || !message) {
            formStatus.textContent = "Please fill in all fields.";
            formStatus.className = "form-error";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";

        emailjs.send(
            "service_bsfygof",
            "template_h8d4sfu",
            {
                name: name,
                email: email,
                subject: subject,
                message: message
            }
        )
        .then(function () {
            formStatus.textContent =
                "Thank you! Your message has been sent successfully.";
            formStatus.className = "form-success";

            contactForm.reset();
        })
        .catch(function (error) {
            console.error("EmailJS Error:", error);

            formStatus.textContent =
                "Message could not be sent. Please try again.";
            formStatus.className = "form-error";
        })
        .finally(function () {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        });
    });
}
