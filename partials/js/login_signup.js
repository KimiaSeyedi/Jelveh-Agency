var small_anim1 = bodymovin.loadAnimation({
  container: document.getElementById("small-login-dark"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/login_dark.json",
  render: "svg",
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});
var small_anim2 = bodymovin.loadAnimation({
  container: document.getElementById("small-signup-dark"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/signup_dark.json",
  render: "svg",
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});
var small_anim3 = bodymovin.loadAnimation({
  container: document.getElementById("small-login-light"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/login_light.json",
  render: "svg",
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});
var small_anim4 = bodymovin.loadAnimation({
  container: document.getElementById("small-signup-light"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/signup_light.json",
  render: "svg",
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});
var anim1 = bodymovin.loadAnimation({
  container: document.getElementById("login-dark"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/login_dark.json",
  render: "svg",
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});
var anim2 = bodymovin.loadAnimation({
  container: document.getElementById("signup-dark"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/signup_dark.json",
  render: "svg",
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});
var anim3 = bodymovin.loadAnimation({
  container: document.getElementById("login-light"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/login_light.json",
  render: "svg",
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});
var anim4 = bodymovin.loadAnimation({
  container: document.getElementById("signup-light"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/signup_light.json",
  render: "svg",
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
});

$(document).ready(function () {
  function box_size() {
    $("#form-box").css(
      "right",
      "calc(100% - " + $("#form-box").width() + "px)"
    );
    $("#anim-box").css("left", "calc(100% - " + $("#anim-box").width() + "px)");
  }
  function change_order() {
    if ($("#form-box").css("right") === "0px") {
      item_animate("box1", false);
      $("#login-dark").addClass("opacity-0");
      $("#signup-dark").removeClass("opacity-0");
      $("#login-light").addClass("opacity-0");
      $("#signup-light").removeClass("opacity-0");
      $("#swap-div1")
        .addClass("opacity-0")
        .removeClass("z-30")
        .addClass("z-20");
      $("#swap-div2")
        .removeClass("opacity-0")
        .removeClass("z-20")
        .addClass("z-30");
      setTimeout(() => {
        box_size();
        $("#form-box-1").addClass("z-[1]").removeClass("z-[2]");
        $("#form-box-2").addClass("z-[2]").removeClass("z-[1]");
      }, 1000);
      setTimeout(() => {
        item_animate("box2", true);
      }, 1500);
    } else {
      $("#signup-dark").addClass("opacity-0");
      $("#login-dark").removeClass("opacity-0");
      $("#signup-light").addClass("opacity-0");
      $("#login-light").removeClass("opacity-0");
      $("#swap-div2")
        .addClass("opacity-0")
        .removeClass("z-30")
        .addClass("z-20");
      $("#swap-div1")
        .removeClass("opacity-0")
        .removeClass("z-20")
        .addClass("z-30");
      item_animate("box2", false);
      setTimeout(() => {
        $("#form-box").css("right", `0px`);
        $("#anim-box").css("left", `0px`);
        $("#form-box-2").addClass("z-[1]").removeClass("z-[2]");
        $("#form-box-1").addClass("z-[2]").removeClass("z-[1]");
        setTimeout(() => {
          item_animate("box1", true);
        }, 200);
      }, 1100);
    }
  }
  $(window).on("resize", () => {
    if ($("#form-box").css("right") !== "0px") {
      box_size();
    }
  });
  $(".swap-btn").on({ click: change_order });
  function item_animate(classname, movein) {
    if (movein) {
      $(".swap-btn").attr("disabled", "disabled");
      $(`.${classname}`).each(function (i) {
        setTimeout(() => {
          $(this)
            .removeClass("opacity-0")
            .removeClass("animate__bounceOut")
            .addClass("animate__bounceIn");
        }, i * 250);
      });
      setTimeout(() => {
        $(".swap-btn").removeAttr("disabled");
      }, 3500);
    } else {
      $(`.${classname}`).each(function (i) {
        i = $(`.${classname}`).length - i;
        setTimeout(() => {
          $(this)
            .removeClass("animate__bounceIn")
            .addClass("animate__bounceOut")
            .addClass("opacity-0");
        }, i * 50);
      });
    }
  }
  item_animate("small-box1", true);
  item_animate("box1", true);
  $(".back-btn").on({
    click: () => {
      history.back();
    },
  });
  function small_change_order() {
    if ($("#small-form-continer2").hasClass("opacity-0")) {
      item_animate("small-box1", false);
      setTimeout(() => {
        $("#small-form-continer2").removeClass("opacity-0");
        $("#small-form-continer1").addClass("opacity-0");
        $("#small-form-box-2").removeClass("z-[1]").addClass("z-[2]");
        $("#small-form-box-1").addClass("z-[1]").removeClass("z-[2]");
        setTimeout(() => {
          item_animate("small-box2", true);
        }, 500);
      }, 1300);
    } else {
      item_animate("small-box2", false);
      setTimeout(() => {
        $("#small-form-continer1").removeClass("opacity-0");
        $("#small-form-continer2").addClass("opacity-0");
        $("#small-form-box-1").removeClass("z-[1]").addClass("z-[2]");
        $("#small-form-box-2").addClass("z-[1]").removeClass("z-[2]");
        setTimeout(() => {
          item_animate("small-box1", true);
        }, 500);
      }, 1300);
    }
  }
  $(".small-swap-btn").on({
    click: small_change_order,
  });

  function box_resize() {
    $("#anim-box").width($("#form-continer").width() / 2.6);
    $("#form-box").width(($("#form-continer").width() / 26) * 16);
  }
  $(window).on({
    resize: box_resize,
  });
  box_resize();
});
