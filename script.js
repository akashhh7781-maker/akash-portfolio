
// ===== PORTFOLIO INITIALIZATION =====

document.addEventListener("DOMContentLoaded", function () {

    console.log("Akash R Portfolio Loaded Successfully!");

    // Active navigation link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-drawer a").forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active-link");
        }
    });

});


// ===== NAVIGATION MENU =====

$(document).ready(function () {

    $("#menuToggle").click(function () {
        $("#navDrawer").addClass("open");
        $("#menuOverlay").addClass("open");
        $(this).attr("aria-expanded", "true");
    });

    $("#menuClose, #menuOverlay").click(function () {
        $("#navDrawer").removeClass("open");
        $("#menuOverlay").removeClass("open");
        $("#menuToggle").attr("aria-expanded", "false");
    });

    $(document).keydown(function (event) {
        if (event.key === "Escape") {
            $("#navDrawer").removeClass("open");
            $("#menuOverlay").removeClass("open");
            $("#menuToggle").attr("aria-expanded", "false");
        }
    });

    // Navigation hover
    $(".nav-drawer a").hover(
        function () {
            $(this).css("color", "#38bdf8");
        },
        function () {
            if (!$(this).hasClass("active-link")) {
                $(this).css("color", "");
            }
        }
    );

});


// ===== CURSOR FOLLOW GLOW =====

$(document).ready(function () {

    if (window.matchMedia("(pointer: fine)").matches) {

        $("body").append('<div class="cursor-glow"></div>');

        $(document).on("mousemove", function (e) {
            $(".cursor-glow").css({
                left: e.clientX + "px",
                top: e.clientY + "px"
            });
        });

    }

});


// ===== HOME PAGE TYPING EFFECT =====

$(document).ready(function () {

    const words = [
        "Web Developer",
        "Tech Enthusiast",
        "Problem Solver"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const element = $(".typing-text");

        if (!element.length) return;

        const word = words[wordIndex];

        element.text(
            deleting
                ? word.substring(0, charIndex--)
                : word.substring(0, charIndex++)
        );

        let speed = deleting ? 55 : 100;

        if (!deleting && charIndex > word.length) {
            deleting = true;
            speed = 1200;
        } else if (deleting && charIndex < 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            charIndex = 0;
            speed = 300;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

});
