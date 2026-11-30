var swiper = new Swiper(".review-swiper1", {
    slidesPerView: 1.2,
    spaceBetween: 5,
    loop: true,
    centeredSlides: true,
    autoplay: {
        delay: 7000,
        disableOnInteraction: false,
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