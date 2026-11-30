var swiper = new Swiper(".customers-swiper", {
  slidesPerView: 2,

  spaceBetween: 4,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    480: {
      slidesPerView: 3,
      spaceBetween: 4,
    },
    640: {
      slidesPerView: 4,
      spaceBetween: 4,
    },
    768: {
      slidesPerView: 5,
      spaceBetween: 4,
    },
    992: {
      slidesPerView: 6,
      spaceBetween: 4,
    },
    1280: {
      slidesPerView: 7,
      spaceBetween: 4,
    },
  },
});

$(document).ready(function () {
  $('.customers-slide').on({
    'mouseenter': function(){
      $(this).children('img').addClass('fa-beat')
    },
    'mouseleave': function(){
      $(this).children('img').removeClass('fa-beat')
    },
  })
})