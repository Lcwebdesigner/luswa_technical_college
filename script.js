// Elite Tech Academy - site script
document.addEventListener("DOMContentLoaded", function () {
    var menuBtn = document.getElementById("menuBtn");
    var navbar = document.getElementById("navbar");
    var navLinks = navbar.querySelectorAll("a");

    // ----- Mobile menu -----
    function setMenu(open) {
        navbar.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.querySelector("i").className = open ? "fas fa-xmark" : "fas fa-bars";
    }

    menuBtn.addEventListener("click", function () {
        setMenu(!navbar.classList.contains("open"));
    });

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () { setMenu(false); });
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 820) setMenu(false);
    });

    // ----- Highlight the nav link of the section on screen -----
    var sections = [];
    navLinks.forEach(function (link) {
        var href = link.getAttribute("href");
        if (href && href.charAt(0) === "#" && href.length > 1 && !link.classList.contains("join-btn")) {
            var target = document.querySelector(href);
            if (target) sections.push({ link: link, el: target });
        }
    });

    function updateActive() {
        var y = window.scrollY + 140;
        var current = sections[0];
        sections.forEach(function (s) {
            if (s.el.offsetTop <= y) current = s;
        });
        sections.forEach(function (s) {
            s.link.classList.toggle("active", s === current);
        });
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();

    // ----- Count-up numbers in the stats bar (runs once) -----
    var counters = document.querySelectorAll(".stat h2");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function countUp(el) {
        var text = el.textContent.trim();
        var target = parseInt(text.replace(/[^0-9]/g, ""), 10);
        var suffix = text.replace(/[0-9,]/g, "");
        if (isNaN(target) || reduceMotion) return;

        var start = null;
        var duration = 1400;

        function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased).toLocaleString("en-US") + suffix;
            if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    countUp(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });
        counters.forEach(function (c) { observer.observe(c); });
    }
});
