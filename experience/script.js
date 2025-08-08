$(document).ready(function(){

    // Menu toggle
    $('#menu').click(function(){
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    // Header and scroll-to-top behavior
    $(window).on('scroll load', function(){
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            $('#scroll-top').addClass('active');
        } else {
            $('#scroll-top').removeClass('active');
        }
    });
});

/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL EXPERIENCE TIMELINE */
// Targets each timeline item under your Experience section
srtop.reveal('.experience .timeline-item', { interval: 200, delay: 300 });

/* SCROLL SERVICES */
// Targets each service card (e.g. Thesis Writing, Data Analysis)
srtop.reveal('.services .service-card', { interval: 200, delay: 400 });

/* SCROLL TESTIMONIALS */
// If you have a testimonials section
srtop.reveal('.testimonials .testimonial-box', { interval: 200, delay: 500 });

// Start of Tawk.to Live Chat
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
    var s1=document.createElement("script"), s0=document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = 'https://embed.tawk.to/60df10bf7f4b000ac03ab6a8/1f9jlirg6';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin','*');
    s0.parentNode.insertBefore(s1, s0);
})();
// End of Tawk.to Live Chat

// Disable developer-tools shortcuts
document.onkeydown = function(e) {
    // F12, Ctrl+Shift+I/C/J, Ctrl+U
    if (
        e.keyCode === 123 ||
        (e.ctrlKey && e.shiftKey && [73, 67, 74].includes(e.keyCode)) ||
        (e.ctrlKey && e.keyCode === 85)
    ) {
        return false;
    }
};

document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'visible') {
        document.title = 'Academic Services | Portfolio';
        $('#favicon').attr('href', '/assets/images/favicon.png');
    } else {
        document.title = 'Don\'t Miss Your Academic Edge!';
        $('#favicon').attr('href', '/assets/images/favhand.png');
    }
});
