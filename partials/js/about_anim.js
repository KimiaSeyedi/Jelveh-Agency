var about_anim = bodymovin.loadAnimation({
    container: document.getElementById("about_anim_dark"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/about_anim.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });

  var about_anim2 = bodymovin.loadAnimation({
    container: document.getElementById("about_anim_light"),
    path: "https://raw.githubusercontent.com/DarkMindpd/Jelveh.agency/master/static/Animations/about_anim_light.json",
    render: "svg",
    loop: true,
    autoplay: true,
  });
  
