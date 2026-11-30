$(document).ready(function () {

  if (
    localStorage.theme === "dark" ||
    (!("theme" in localStorage) &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    $("html").addClass("dark");
    $(".dark-btn").removeClass("fa-moon-stars").addClass("fa-sun-bright");
  } else {
    $("html").removeClass("dark");
    $(".dark-btn").removeClass("fa-sun-bright").addClass("fa-moon-stars");
  }

  if (localStorage.getItem("darkmode") === 'true') {
    $("html").addClass("dark");
    $(".dark-btn").removeClass("fa-moon-stars").addClass("fa-sun-bright");
  } else if (localStorage.getItem("darkmode") === 'false') {
    $("html").removeClass("dark");
    $(".dark-btn").removeClass("fa-sun-bright").addClass("fa-moon-stars");
  }

  $(".dark-btn").on({
    click: function () {
      if ($('html').hasClass("dark")) {
        $(".dark-btn").removeClass("fa-sun-bright").addClass("fa-moon-stars");
        $("html").removeClass("dark");
        localStorage.setItem("darkmode", false);
      } else {
        $(".dark-btn").removeClass("fa-moon-stars").addClass("fa-sun-bright");
        $("html").addClass("dark");
        localStorage.setItem("darkmode", true);
      }
    },
    mouseenter: function () {
      $(this).addClass("fa-beat-fade");
    },
    mouseleave: function () {
      $(this).removeClass("fa-beat-fade");
    },
  });
});
