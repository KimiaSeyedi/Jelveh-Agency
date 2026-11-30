var anim = bodymovin.loadAnimation({
  container: document.getElementById("logo_anim"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/firework.json",
  render: "svg",
  loop: false,
  autoplay: false,
});

$(document).ready(function () {
  $(".logo").on({
    mouseenter: function () {
      $("#logo_anim").removeClass("hidden").addClass("absolute");
      $(this).addClass('animate__pulse')
      anim.stop();
      anim.play();
      setTimeout(function() {
        $("#logo_anim").removeClass("absolute").addClass("hidden");
    },3000)
    },
    mouseleave : function() {
        $(this).removeClass('animate__pulse')
    }
  });
});
