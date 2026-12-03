let services = null;

(async function () {
    let response = await fetch("https://semicode.tech/api/v1/l10nhouse/services");
    services = await response.json();

    let i = 0;

    for(let service of services){
        $("#Services .row").append(`
            <div class="col-md-6 col-lg-6 wow ${((i+1) % 2 == 0)? 'animate__fadeInRight' : 'animate__fadeInLeft'}" data-wow-delay="${i * 0.2}s">
                <div class="box item text-center">
                    <img src="./image/${service.icon}" alt="">
                    <h4 class="my-3">${service.title}</h4>
                    <p>${prepareDescription(service.description.slice(0, 150))}... <a class="firstColor fw-medium" onclick="showService(${i});">Read More</a></p>
                </div>
            </div>
        `);
        i++;
    }
})();

(async function () {
    let response = await fetch("https://semicode.tech/api/v1/l10nhouse/sectors");
    sectors = await response.json();

    let i = 0;

    for(let sector of sectors){
        $(".popup[data-popup-name='sectors'] .row").append(`
            <div class="col-sm-6 col-md-4 col-lg-3">
                <div class="item text-center">
                    <img src="./image/sec/${sector.icon}" class="mb-3" alt="">
                    <p class="mb-0">${sector.name}</p>
                </div>
            </div>
        `);
        i++;
    }
})();

(async function () {
    let response = await fetch("https://semicode.tech/api/v1/l10nhouse/languages");
    languages = await response.json();

    let i = 0;

    for(let language of languages){
        $(".popup[data-popup-name='languages'] .body").append(`
            <div class="section">
                <h4>${language.continent}</h4>
                <ul class="list-unstyled">
                    ${prepareLanguages(language.languages)}
                </ul>
            </div>
        `);
        i++;
    }
})();

$(".popup .box").click(function(e){
    e.stopPropagation();
})

$(document).ready(function(){
    $("#Video button i").on('click', function(){
    $(`.popup[data-popup-name='video']`).css("display", "flex");
});
$(`.popup[data-popup-name='video']`).on('click', function(e) {
    if (e.target === this) {
        $(this).fadeOut(300, function(){
            let iframe = $(this).find('iframe');
            iframe.attr('src', iframe.attr('src'));
        }); 
    }
    });
});

$(window).scroll(function(){
    $("nav").toggleClass("scrolled", window.scrollY >= 10);

    let $sections = $('header, section[id]');

    $sections.each(function(index, section){
        let $section = $(section),
        sectionId = $section.attr('id'),
        sectionTop = $section.offset().top,
        sectionBottom = sectionTop + $section.outerHeight(true),
        navbarHeight = $('nav').outerHeight(true),
        scrollY = window.scrollY + navbarHeight ; 
        if(scrollY >= sectionTop && scrollY < sectionBottom){
            $(`.nav-link.active`).removeClass('active');
            $(`.nav-link[href = '#${sectionId}']`).addClass('active');
        }
    });
});


$('a[href^="#"]').on('click', function(e) {
    let targetId = $(this).attr('href');
    
    if (targetId === '#' || targetId === '') return;

    let $targetSection = $(targetId);

    if ($targetSection.length) {
        e.preventDefault(); 

        let $nav = $('nav');
        
        let wasScrolled = $nav.hasClass('scrolled');
        if (!wasScrolled) $nav.addClass('scrolled');
        let navbarHeight = $nav.outerHeight(true);
        if (!wasScrolled) $nav.removeClass('scrolled');

        let targetPosition = $targetSection.offset().top - navbarHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
});

new WOW({
    animateClass: 'animate__animated',
}).init();

$(document).ready(function(){
  $(".owl-carousel").owlCarousel({
    items: 5,
    loop:true,
    margin:10,
    slideBy: 5,
    responsive:{
        0:{
            items:1,
            slideBy: 1,

        },
        400:{
            items: 2,
            slideBy: 2,
        },  
        600:{
            items:3,
            slideBy: 3,
        },
        850: {
            items:4,
            slideBy: 4,
        },
        1000:{
            items:5,
            slideBy: 5,
        }
    },
    autoplay: true,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
  });
});



const toTopBtn = document.getElementById("toTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 15) {
    toTopBtn.classList.add("show");
  } else {
    toTopBtn.classList.remove("show");
  }
});

toTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});



window.addEventListener("DOMContentLoaded", function(){
let loadingPage = document.querySelector(".loadingPage");
    loadingPage.classList.add("hide");

    setTimeout(function(){
        loadingPage.classList.add("d-none");
    },1000)
});