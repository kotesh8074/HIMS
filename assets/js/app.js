/* ==========================================================
   HIMS - Hospital Information Management System
   Main Application JavaScript
   File: assets/js/app.js
========================================================== */


/* ==========================================================
   DOM READY
========================================================== */

document.addEventListener("DOMContentLoaded", function() {


    initializeSidebar();

    initializePasswordToggle();

    initializeDropdowns();

    initializeTooltips();

    initializeDateTime();

    initializeScrollTop();

    initializeActiveMenu();

});



/* ==========================================================
   SIDEBAR TOGGLE
========================================================== */


function initializeSidebar() {


    const menuToggle = document.querySelector(".menu-toggle");

    const sidebar = document.querySelector(".sidebar");

    const overlay = document.querySelector(".sidebar-overlay");



    if (menuToggle && sidebar) {


        menuToggle.addEventListener("click", function() {


            sidebar.classList.toggle("active");


            if (overlay) {

                overlay.classList.toggle("active");

            }


        });


    }



    if (overlay) {


        overlay.addEventListener("click", function() {


            sidebar.classList.remove("active");

            overlay.classList.remove("active");


        });


    }


}



/* ==========================================================
   PASSWORD SHOW / HIDE
========================================================== */


function initializePasswordToggle() {


    const passwordIcons = document.querySelectorAll(".password-toggle");



    passwordIcons.forEach(function(icon) {


        icon.addEventListener("click", function() {


            const input = this.parentElement.querySelector("input");



            if (input.type === "password") {


                input.type = "text";

                this.classList.remove("bi-eye");

                this.classList.add("bi-eye-slash");


            } else {


                input.type = "password";

                this.classList.remove("bi-eye-slash");

                this.classList.add("bi-eye");


            }


        });


    });


}



/* ==========================================================
   ACTIVE SIDEBAR MENU
========================================================== */

function initializeActiveMenu() {

    const currentPage = window.location.pathname.split("/").pop();

    const menuLinks = document.querySelectorAll(".sidebar-menu a");


    menuLinks.forEach(function(link) {

        const href = link.getAttribute("href");


        // Active menu
        if (href === currentPage) {

            link.classList.add("active");

        }


        // Stop refreshing same page
        link.addEventListener("click", function(e) {

            if (href === currentPage) {

                e.preventDefault();

            }

        });


    });

}


/* ==========================================================
   BOOTSTRAP DROPDOWN INITIALIZATION
========================================================== */


function initializeDropdowns() {


    const dropdownElements = document.querySelectorAll(".dropdown-toggle");



    dropdownElements.forEach(function(element) {


        element.addEventListener("click", function(e) {


            e.preventDefault();



            const menu = this.nextElementSibling;



            if (menu) {


                menu.classList.toggle("show");


            }


        });


    });


}



/* ==========================================================
   TOOLTIP INITIALIZATION
========================================================== */


function initializeTooltips() {


    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));



    tooltipTriggerList.map(function(tooltipTriggerEl) {


        return new bootstrap.Tooltip(tooltipTriggerEl);


    });


}



/* ==========================================================
   DATE AND TIME
========================================================== */


function initializeDateTime() {


    const dateElement = document.querySelector(".current-date");

    const timeElement = document.querySelector(".current-time");



    function updateDateTime() {


        const now = new Date();



        if (dateElement) {


            dateElement.innerHTML =
                now.toLocaleDateString();


        }



        if (timeElement) {


            timeElement.innerHTML =
                now.toLocaleTimeString();


        }


    }



    updateDateTime();



    setInterval(updateDateTime, 1000);


}



/* ==========================================================
   SCROLL TO TOP
========================================================== */


function initializeScrollTop() {


    const button = document.querySelector(".scroll-top");



    if (button) {


        window.addEventListener("scroll", function() {


            if (window.scrollY > 300) {


                button.style.display = "flex";


            } else {


                button.style.display = "none";


            }


        });



        button.addEventListener("click", function() {


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });


        });


    }


}



/* ==========================================================
   CONFIRM DELETE
========================================================== */


function confirmDelete(message = "Are you sure you want to delete this item?") {


    return confirm(message);


}



/* ==========================================================
   SUCCESS ALERT
========================================================== */


function showSuccess(message) {


    createAlert(
        message,
        "success"
    );


}



/* ==========================================================
   ERROR ALERT
========================================================== */


function showError(message) {


    createAlert(
        message,
        "danger"
    );


}



/* ==========================================================
   ALERT CREATOR
========================================================== */


function createAlert(message, type) {


    const alertBox = document.createElement("div");


    alertBox.className =
        "alert alert-" + type;



    alertBox.style.position = "fixed";

    alertBox.style.top = "20px";

    alertBox.style.right = "20px";

    alertBox.style.zIndex = "9999";



    alertBox.innerHTML = message;



    document.body.appendChild(alertBox);



    setTimeout(function() {


        alertBox.remove();


    }, 3000);


}



/* ==========================================================
   FORM VALIDATION
========================================================== */


function validateForm(formId) {


    const form = document.getElementById(formId);



    if (!form) {

        return false;

    }



    const inputs = form.querySelectorAll(
        "input[required],select[required],textarea[required]"
    );



    let valid = true;



    inputs.forEach(function(input) {


        if (input.value.trim() === "") {


            input.classList.add("is-invalid");

            valid = false;


        } else {


            input.classList.remove("is-invalid");


        }


    });



    return valid;


}



/* ==========================================================
   LOADING BUTTON
========================================================== */


function buttonLoading(button) {


    if (button) {


        button.disabled = true;

        button.innerHTML =
            '<span class="spinner-border spinner-border-sm"></span> Loading...';


    }


}



/* ==========================================================
   PRINT PAGE
========================================================== */


function printPage() {


    window.print();


}



/* ==========================================================
   LOGOUT
========================================================== */


function logout() {


    // if (confirm("Do you want to logout?")) {


    //     window.location.href = "index.html";


    // }
    window.location.href = "index.html";

}



/* ==========================================================
   END OF APP.JS
========================================================== */


function toggleMenu() {

    let menu = document.getElementById("profileMenu");

    menu.style.display =
        menu.style.display === "block" ? "none" : "block";
}


// Close when clicking outside

document.addEventListener("click", function(e) {

    let user = document.querySelector(".user");
    let menu = document.getElementById("profileMenu");

    if (!user.contains(e.target)) {
        menu.style.display = "none";
    }

});