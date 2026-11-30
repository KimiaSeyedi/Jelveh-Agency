$(document).ready(function () {
  var page = 1;
  slide_next(page);
  $("#service-next").on("click", function () {
    if (page === 4) {
      page = 1;
    } else {
      page += 1;
    }
    slide_next(page);
  });
  $("#service-prev").on("click", function () {
    if (page === 1) {
      page = 4;
    } else {
      page -= 1;
    }
    slide_prev(page);
  });
  function slide_next(page) {
    if (page === 1) {
      $("#service-swiper-slide1").css({
        "transition-duration": "300ms",
        height: "100%",
      });
      delay("gradient-one", "gradient-four", 300);
      $("#service-swiper-slide4").css({
        "transition-duration": "0ms",
        width: "0px",
        height: "0px",
      });
      page_items_hide();
      page_1();
    } else if (page === 2) {
      $("#service-swiper-slide2").css({
        "transition-duration": "300ms",
        width: "100%",
      });
      delay("gradient-two", "gradient-one", 300);
      $("#service-swiper-slide1").css({
        "transition-duration": "0ms",
        height: "0%",
      });
      page_items_hide();
      page_2();
    } else if (page === 3) {
      $("#service-swiper-slide3").css({
        "transition-duration": "300ms",
        opacity: "1",
      });
      delay("gradient-tree", "gradient-two", 300);
      $("#service-swiper-slide2").css({
        "transition-duration": "0ms",
        width: "0%",
      });
      page_items_hide();
      page_3();
    } else {
      $("#service-swiper-slide4").css({
        "transition-duration": "500ms",
        width: "1500px",
        height: "1500px",
      });
      delay("gradient-four", "gradient-tree", 500);
      setTimeout(function(){
        $("#service-swiper-slide4").css({
          "transition-duration": "00ms",
          width: "100%",
          height: "100%",
        });
      },500)
      $("#service-swiper-slide3").css({
        "transition-duration": "0ms",
        opacity: "0",
      });
      page_items_hide();
      page_4()
    }
  }
  function slide_prev(page) {
    if (page === 4) {
      $("#service-swiper-slide4").css({
        "transition-duration": "500ms",
        width: "1500px",
        height: "1500px",
      });
      delay("gradient-four", "gradient-one", 500);
      setTimeout(function(){
        $("#service-swiper-slide4").css({
          "transition-duration": "00ms",
          width: "100%",
          height: "100%",
        });
      },500)
      $("#service-swiper-slide1").css({
        "transition-duration": "0ms",
        height: "0%",
      });
      page_items_hide();
      page_4()
    } else if (page === 3) {
      $("#service-swiper-slide3").css({
        "transition-duration": "300ms",
        opacity: "1",
      });
      delay("gradient-tree", "gradient-four", 300);
      $("#service-swiper-slide4").css({
        "transition-duration": "0ms",
        width: "0px",
        height: "0px",
      });
      page_items_hide();
      page_3();
    } else if (page === 2) {
      $("#service-swiper-slide2").css({
        "transition-duration": "300ms",
        width: "100%",
      });
      delay("gradient-two", "gradient-tree", 300);
      $("#service-swiper-slide3").css({
        "transition-duration": "0ms",
        opacity: "0",
      });
      page_items_hide();
      page_2();
    } else {
      $("#service-swiper-slide1").css({
        "transition-duration": "300ms",
        height: "100%",
      });
      delay("gradient-one", "gradient-two", 300);
      $("#service-swiper-slide2").css({
        "transition-duration": "0ms",
        width: "0%",
      });
      page_items_hide();
      page_1();
    }
  }
  function delay(add, remove, time) {
    setTimeout(function () {
      $("#service-swiper").addClass(add);
      $("#service-swiper").removeClass(remove);
    }, time);
  }
});

function page_items_hide() {
  $("#service-swiper .animate__animated").addClass("hidden");
}

function page_1() {
  setTimeout(function () {
    $("#service-1-anim").removeClass("hidden");
  }, 300);
  setTimeout(function () {
    $("#service-swiper-slide1 h3").removeClass("hidden");
  }, 900);
  var i = 1;

  for (var x = 1400; x < 2400; x += 200) {
    setTimeout(function () {
      $(`#service-swiper-slide1 li:nth-of-type(${i})`)
        .removeClass("hidden")
        .addClass("flex");
      i++;
    }, x);
  }
  setTimeout(function () {
    $(`#service-swiper-slide1 .btn`).removeClass("hidden");
    i++;
  }, 3000);
}

function page_2() {
  setTimeout(function () {
    $("#service-2-anim").removeClass("hidden");
  }, 300);
  setTimeout(function () {
    $("#service-swiper-slide2 .border-4").removeClass("hidden");
  }, 900);
  setTimeout(function () {
    $("#service-swiper-slide2 .last-anim").removeClass("hidden");
  }, 1400);
}

function page_3() {
  setTimeout(function () {
    $("#service-swiper-slide3 .part-1").removeClass("hidden");
  }, 300);
  setTimeout(function () {
    $("#service-3-anim").removeClass("hidden");
  }, 900);
  setTimeout(function () {
    $("#service-swiper-slide3 .part-2").removeClass("hidden");
  }, 1500);
  setTimeout(function () {
    $("#service-swiper-slide3 .btn").removeClass("hidden");
  }, 2100);
}

function page_4() {
  $("#service-swiper-slide4 > div").removeClass('hidden').addClass('flex')
  setTimeout(function () {
    $("#service-4-anim").removeClass("hidden");
  }, 300);
  setTimeout(function () {
    $("#service-swiper-slide4 .border-4").removeClass("hidden");
  }, 900);
  setTimeout(function () {
    $("#service-swiper-slide4 .last-anim").removeClass("hidden");
  }, 1400);
}
var service_1 = bodymovin.loadAnimation({
  container: document.getElementById("service-1-anim"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/service_swiper_1.json",
  render: "svg",
  loop: true,
  autoplay: true,
});

var service_2 = bodymovin.loadAnimation({
  container: document.getElementById("service-2-anim"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/service_swiper_2.json",
  render: "svg",
  loop: true,
  autoplay: true,
});

var service_3 = bodymovin.loadAnimation({
  container: document.getElementById("service-3-anim"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/service_swiper_3.json",
  render: "svg",
  loop: true,
  autoplay: true,
});


var service_4 = bodymovin.loadAnimation({
  container: document.getElementById("service-4-anim"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/service_swiper_4.json",
  render: "svg",
  loop: true,
  autoplay: true,
});
