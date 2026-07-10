/* ==========================================================
   HIMS - Hospital Information Management System
   Dashboard JavaScript
   File: assets/js/dashboard.js
========================================================== */


/* ==========================================================
   DASHBOARD INITIALIZATION
========================================================== */

document.addEventListener("DOMContentLoaded", function() {


    loadDashboardCounters();

    initializeCharts();

    initializeDashboardCards();

    initializeCalendar();


});



/* ==========================================================
   COUNTER ANIMATION
========================================================== */


function loadDashboardCounters() {


    const counters =
        document.querySelectorAll(".counter");



    counters.forEach(function(counter) {


        let target =
            Number(counter.getAttribute("data-count"));



        let count = 0;



        let speed = target / 100;



        let timer = setInterval(function() {


            count += speed;



            if (count >= target) {


                counter.innerHTML = target;

                clearInterval(timer);


            } else {


                counter.innerHTML =
                    Math.floor(count);


            }



        }, 20);



    });


}



/* ==========================================================
   CHART INITIALIZATION
========================================================== */


function initializeCharts() {



    if (typeof Chart === "undefined") {

        return;

    }



    const patientChart =
        document.getElementById("patientChart");



    if (patientChart) {


        new Chart(patientChart, {

            type: "line",

            data: {


                labels: [

                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun"

                ],


                datasets: [{


                    label: "Patients",

                    data: [

                        120,
                        190,
                        150,
                        240,
                        300,
                        350

                    ],


                    tension: .4


                }]


            },


            options: {


                responsive: true,


                maintainAspectRatio: false


            }


        });


    }





    const revenueChart =
        document.getElementById("revenueChart");



    if (revenueChart) {


        new Chart(revenueChart, {


            type: "bar",


            data: {


                labels: [

                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri",
                    "Sat",
                    "Sun"

                ],


                datasets: [{


                    label: "Revenue",


                    data: [

                        5000,
                        7000,
                        6000,
                        9000,
                        12000,
                        10000,
                        15000

                    ]


                }]


            },


            options: {


                responsive: true,


                maintainAspectRatio: false


            }



        });


    }


}



/* ==========================================================
   DASHBOARD CARD HOVER EFFECT
========================================================== */


function initializeDashboardCards() {


    const cards =
        document.querySelectorAll(".dashboard-stat-card");



    cards.forEach(function(card) {


        card.addEventListener("mouseenter", function() {


            this.style.transform =
                "translateY(-8px)";


        });



        card.addEventListener("mouseleave", function() {


            this.style.transform =
                "translateY(0)";


        });


    });


}



/* ==========================================================
   SIMPLE CALENDAR
========================================================== */


function initializeCalendar() {


    const calendar =
        document.querySelector(".calendar-date");



    if (calendar) {


        let date = new Date();



        calendar.innerHTML =
            date.toDateString();


    }


}



/* ==========================================================
   APPOINTMENT FILTER
========================================================== */


function filterAppointments(status) {


    const appointments =
        document.querySelectorAll(".appointment-item");



    appointments.forEach(function(item) {



        if (status === "all") {


            item.style.display = "flex";


        } else {


            let itemStatus =
                item.getAttribute("data-status");



            if (itemStatus === status) {


                item.style.display = "flex";


            } else {


                item.style.display = "none";


            }


        }



    });



}



/* ==========================================================
   SEARCH DASHBOARD TABLE
========================================================== */


function searchTable(inputId, tableId) {


    const input =
        document.getElementById(inputId);



    const table =
        document.getElementById(tableId);



    if (!input || !table) {

        return;

    }



    input.addEventListener("keyup", function() {


        let value =
            this.value.toLowerCase();



        let rows =
            table.getElementsByTagName("tr");



        for (let i = 1; i < rows.length; i++) {


            let text =
                rows[i].innerText.toLowerCase();



            if (text.includes(value)) {


                rows[i].style.display = "";


            } else {


                rows[i].style.display = "none";


            }



        }



    });



}



/* ==========================================================
   EXPORT REPORT
========================================================== */


function exportReport() {


    alert(
        "Report export started..."
    );


}



/* ==========================================================
   DASHBOARD REFRESH
========================================================== */


function refreshDashboard() {


    const loader =
        document.querySelector(".dashboard-loader");



    if (loader) {


        loader.style.display = "block";


    }



    setTimeout(function() {


        window.location.reload();



    }, 1000);



}



/* ==========================================================
   END OF DASHBOARD.JS
========================================================== */