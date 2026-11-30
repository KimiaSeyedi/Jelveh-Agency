var swiper = new Swiper(".why-jelveh", {
    slidesPerView: 1,
    grid: {
      rows: 2,
    },
    spaceBetween: 16,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
        640: {
          slidesPerView: 2,
          grid: {
            rows: 2,
          },
        },
        768: {
          slidesPerView: 2,
          grid: {
            rows: 2,
          },
        },
        992: {
          slidesPerView: 3,
          grid: {
            rows: 2,
          },
        },
        1280: {
          slidesPerView: 3,
          grid: {
            rows: 2,
          },
        },
      },
  });