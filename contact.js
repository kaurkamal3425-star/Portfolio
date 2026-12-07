emailjs.init("V-GRVHdXaZIsJcpTo");

document
.getElementById("contact-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    emailjs.sendForm(
        "service_b9gw6qc",
        "template_lu2wkcp",
        this
    )
    .then(() => {

        alert("Message Sent Successfully!");

        this.reset();

    })
    .catch((error) => {

        alert("Failed to send message");

        console.log(error);

    });

});