var swiper = new Swiper(".education-swiper1", {
  slidesPerView: 1.2,
  spaceBetween: 5,
  loop: true,
  centeredSlides: true,
  autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      reverseDirection: true,
    },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 5,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 5,
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 5,
    },
    1280: {
      slidesPerView: 3,
      spaceBetween: 5,
    },
  },
});

$(document).ready(function () {
  $(".education-hover").hover(
    function () {
      var autoWidth = ($(this).find("> div > i").width())+($(this).find("> div > span").width())+ 18;
      $(this).find("> div").animate({ width: autoWidth }, 200);
    },
    function () {
      $(this).find("> div").animate({ width: "28px" }, 200);
    }
  );
  $(".education-slide a").hover(
    function(){
        $(this).find('> i').addClass('fa-shake')
    },
    function(){
        $(this).find('> i').removeClass('fa-shake')
    }
  )
});
