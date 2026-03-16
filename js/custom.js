$(document).ready(function () {
    $('.navbar-toggle').click(function () {
        $('header nav').slideToggle();
        $(this).toggleClass('show');
    });

    // $("#register-form").validate({
    //     rules: {
    //         name: "required",
    //         email: {
    //             required: true,
    //             email: true
    //         },
    //         phone: {
    //             required: true,
    //             phoneUS: true // Assumes US phone validation; customize if needed
    //         },
    //         agreeSms: {
    //             required: true,
    //             agreeSms: true
    //         },
    //         agreeterms: {
    //             required: true,
    //             agreeterms: true
    //         }
    //     },
    //     messages: {
    //         name: "Please enter your name",
    //         email: {
    //             required: "Please enter your email",
    //             email: "Please enter a valid email address"
    //         },
    //         phone: {
    //             required: "Please enter your phone number",
    //             phoneUS: "Please enter a valid phone number"
    //         },
    //         agreeSms: {
    //             required: "Please Check the box to submit form",
    //             agreeSms: "Please Check the box to submit form"
    //         },
    //         agreeterms: {
    //             required: "Please Check the box to submit form",
    //             agreeterms: "Please Check the box to submit form"
    //         }
    //     },
    //     errorPlacement: function (error, element) {
    //         error.insertAfter(element);
    //     },
    //     submitHandler: function (form) {
    //         form.submit();
    //     }
    // });

    $("#about-form").validate({
        rules: {
            name: "required",
            email: {
                required: true,
                email: true
            },
            phone: {
                required: true,
                phoneUS: true // Assumes US phone validation; customize if needed
            }
        },
        messages: {
            name: "Please enter your name",
            email: {
                required: "Please enter your email",
                email: "Please enter a valid email address"
            },
            phone: {
                required: "Please enter your phone number",
                phoneUS: "Please enter a valid phone number"
            }
        },
        errorPlacement: function (error, element) {
            error.insertAfter(element);
        },
        submitHandler: function (form) {
            form.submit();
        }
    });
});

$('.content-slider').slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: true,
    arrows: false,
    // autoplay: true,
    // autoplaySpeed: 1000,
});

document.getElementById("register-form").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent default form submission

    // Clear previous error messages
    document.querySelectorAll(".error-message").forEach(el => el.style.display = "none");

    // Get form fields and checkboxes
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const agreeSms = document.getElementById("agreeSms").checked;
    const agreeterms = document.getElementById("agreeterms").checked;

    let isValid = true;

    // Validate fields and display errors
    if (!name) {
        showError("name-error", "Name is required.");
        isValid = false;
    }

    if (!email) {
        showError("email-error", "Email is required.");
        isValid = false;
    }

    if (!phone) {
        showError("phone-error", "Phone is required.");
        isValid = false;
    }

    if (!agreeSms) {
        showError("agreeSms-error", "You must agree to receive SMS.");
        isValid = false;
    }

    if (!agreeterms) {
        showError("agreeterms-error", "You must agree to the terms and conditions.");
        isValid = false;
    }

    // If valid, display success message
    if (isValid) {
        document.getElementById("message-box").style.display = "block";
    }
});

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = "block";
}
