var webpage_anim1 = bodymovin.loadAnimation({
  container: document.getElementById("web-top-anim"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/service_swiper_1.json",
  render: "svg",
  loop: true,
  autoplay: true,
});

var webpage_anim2 = bodymovin.loadAnimation({
  container: document.getElementById("cloud-anim-dark"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/cloud.json",
  render: "svg",
  loop: true,
  autoplay: true,
});

var webpage_anim2 = bodymovin.loadAnimation({
  container: document.getElementById("cloud-anim-light"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/daycloud.json",
  render: "svg",
  loop: true,
  autoplay: true,
});

var webpage_anim3 = bodymovin.loadAnimation({
  container: document.getElementById("moon-anim"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/moon_cloud.json",
  render: "svg",
  loop: true,
  autoplay: true,
});

var webpage_anim3 = bodymovin.loadAnimation({
  container: document.getElementById("sun-anim"),
  path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/skysun.json",
  render: "svg",
  loop: true,
  autoplay: true,
});

$(document).ready(function () {
    function loopAnimateTranslate(element, translateDistance, duration) {
        var translateState = 0; 
      
        function animateTranslate() {
          var translateX = (translateState % 2 === 0) ? translateDistance : -translateDistance;
      
          element.animate({
            translateDummy: translateX
          }, {
            duration: duration,
            step: function(now) {
              $(this).css({
                transform: 'translateX(' + now + 'px)'
              });
            },
            complete: function() {
              translateState++;
              
              animateTranslate();
            }
          }, 'linear');
        }
      
        animateTranslate();
      }
      
      loopAnimateTranslate($('#cloud-anim-dark'), -77, 2500);
      loopAnimateTranslate($('#cloud-anim-light'), -77, 2500);
      loopAnimateTranslate($('#cloud-anim2-dark'), -77, 3179);
      loopAnimateTranslate($('#cloud-anim2-light'), -77, 3179);
      loopAnimateTranslate($('#cloud-anim3-dark'), -77, 2634);
      loopAnimateTranslate($('#cloud-anim3-light'), -77, 2634);
      loopAnimateTranslate($('#cloud-anim4-dark'), -77, 4398);
      loopAnimateTranslate($('#cloud-anim4-light'), -77, 4398);
      loopAnimateTranslate($('#cloud-anim5-dark'), -77, 3876);
      loopAnimateTranslate($('#cloud-anim5-light'), -77, 3876);


});



var webpage_anim5 = bodymovin.loadAnimation({
    container: document.getElementById("cloud-anim2-dark"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/cloud.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });

  var webpage_anim6 = bodymovin.loadAnimation({
    container: document.getElementById("cloud-anim3-dark"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/cloud.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });

  var webpage_anim7 = bodymovin.loadAnimation({
    container: document.getElementById("cloud-anim4-dark"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/cloud.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });

  var webpage_anim6 = bodymovin.loadAnimation({
    container: document.getElementById("cloud-anim5-dark"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/cloud.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });

  var webpage_anim5 = bodymovin.loadAnimation({
    container: document.getElementById("cloud-anim2-light"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/daycloud.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });

  var webpage_anim6 = bodymovin.loadAnimation({
    container: document.getElementById("cloud-anim3-light"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/daycloud.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });

  var webpage_anim7 = bodymovin.loadAnimation({
    container: document.getElementById("cloud-anim4-light"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/daycloud.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });

  var webpage_anim6 = bodymovin.loadAnimation({
    container: document.getElementById("cloud-anim5-light"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/daycloud.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });
