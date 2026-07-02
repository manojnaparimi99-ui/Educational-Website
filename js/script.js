// Welcome Message
window.onload = function () {
    console.log("Welcome to ABC Educational Institute");
};

// Contact Form Validation
function validateContactForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return false;
    }

    if (email === "") {
        alert("Please enter your email.");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email.");
        return false;
    }

    if (phone === "") {
        alert("Please enter your phone number.");
        return false;
    }

    if (phone.length != 10 || isNaN(phone)) {
        alert("Phone number must be 10 digits.");
        return false;
    }

    if (message === "") {
        alert("Please enter your message.");
        return false;
    }

    alert("Your message has been submitted successfully!");
    return true;
}

// Admission Form Validation
function validateAdmissionForm() {

    let student = document.getElementById("student").value.trim();
    let email = document.getElementById("admissionEmail").value.trim();
    let phone = document.getElementById("admissionPhone").value.trim();
    let course = document.getElementById("course").value;

    if (student === "") {
        alert("Please enter your name.");
        return false;
    }

    if (email === "") {
        alert("Please enter your email.");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email.");
        return false;
    }

    if (phone.length != 10 || isNaN(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return false;
    }

    if (course === "") {
        alert("Please select a course.");
        return false;
    }

    alert("Admission application submitted successfully!");
    return true;
}