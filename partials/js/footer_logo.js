$(document).ready(function () {
  $(window).resize(function () {
    $("#footer-logo-dark").width($("#footer-logo-dark").height());
  });
  $("#footer-logo-dark").on({
    mouseenter: function (event) {
      var $div = $(this);
      var first_w = parseFloat($div.height()) * 2.879;

      var offset = $div.offset();
      var width = $div.outerWidth();
      var height = $div.outerHeight();

      var topEdge = offset.top;
      var bottomEdge = topEdge + height;
      var leftEdge = offset.left;
      var rightEdge = leftEdge + width;

      var mouseX = event.pageX;
      var mouseY = event.pageY;

      var topDistance = Math.abs(topEdge - mouseY);
      var bottomDistance = Math.abs(bottomEdge - mouseY);
      var leftDistance = Math.abs(leftEdge - mouseX);
      var rightDistance = Math.abs(rightEdge - mouseX);

      var minDistance = Math.min(
        topDistance,
        bottomDistance,
        leftDistance,
        rightDistance
      );
      var enteredFrom = "";

      if (minDistance === topDistance) {
        enteredFrom = "top";
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 8NNNNNN.png");
        $div
          .find("> img:nth-of-type(1)")
          .addClass("object-left")
          .removeClass("object-right");
        $div.animate({ width: first_w }, 500);
      } else if (minDistance === bottomDistance) {
        enteredFrom = "bottom";
        $div
          .find("> img:nth-of-type(1)")
          .removeClass("object-left")
          .addClass("object-right");
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 7NNNN.png");
        $div.animate({ width: first_w }, 500);
      } else if (minDistance === leftDistance) {
        enteredFrom = "left";
        $div
          .find("> img:nth-of-type(1)")
          .removeClass("object-left")
          .addClass("object-right");
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 7NNNN.png");
        $div.animate({ width: first_w }, 500);
      } else if (minDistance === rightDistance) {
        enteredFrom = "right";
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 8NNNNNN.png");
        $div
          .find("> img:nth-of-type(1)")
          .addClass("object-left")
          .removeClass("object-right");
        $div.animate({ width: first_w }, 500);
      } else {
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 8NNNNNN.png");
        $div
          .find("> img:nth-of-type(1)")
          .addClass("object-left")
          .removeClass("object-right");
        $div.animate({ width: first_w }, 500);
      }
    },
    mouseleave: function () {
      $("#footer-logo-dark").animate(
        { width: $("#footer-logo-dark").height() },
        500
      );
      setTimeout(() => {
        $(this)
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 1NNN.png");
      }, 500);
    },
  });
  $(window).resize(function () {
    $("#footer-logo-light").width($("#footer-logo-light").height());
  });
  $("#footer-logo-light").on({
    mouseenter: function (event) {
      var $div = $(this);
      var first_w = parseFloat($div.height()) * 2.879;

      var offset = $div.offset();
      var width = $div.outerWidth();
      var height = $div.outerHeight();

      var topEdge = offset.top;
      var bottomEdge = topEdge + height;
      var leftEdge = offset.left;
      var rightEdge = leftEdge + width;

      var mouseX = event.pageX;
      var mouseY = event.pageY;

      var topDistance = Math.abs(topEdge - mouseY);
      var bottomDistance = Math.abs(bottomEdge - mouseY);
      var leftDistance = Math.abs(leftEdge - mouseX);
      var rightDistance = Math.abs(rightEdge - mouseX);

      var minDistance = Math.min(
        topDistance,
        bottomDistance,
        leftDistance,
        rightDistance
      );
      var enteredFrom = "";

      if (minDistance === topDistance) {
        enteredFrom = "top";
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 8NNNNN.png");
        $div
          .find("> img:nth-of-type(1)")
          .addClass("object-left")
          .removeClass("object-right");
        $div.animate({ width: first_w }, 500);
      } else if (minDistance === bottomDistance) {
        enteredFrom = "bottom";
        $div
          .find("> img:nth-of-type(1)")
          .removeClass("object-left")
          .addClass("object-right");
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 7NNN.png");
        $div.animate({ width: first_w }, 500);
      } else if (minDistance === leftDistance) {
        enteredFrom = "left";
        $div
          .find("> img:nth-of-type(1)")
          .removeClass("object-left")
          .addClass("object-right");
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 7NNN.png");
        $div.animate({ width: first_w }, 500);
      } else if (minDistance === rightDistance) {
        enteredFrom = "right";
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 8NNNNN.png");
        $div
          .find("> img:nth-of-type(1)")
          .addClass("object-left")
          .removeClass("object-right");
        $div.animate({ width: first_w }, 500);
      } else {
        $div
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 8NNNNN.png");
        $div
          .find("> img:nth-of-type(1)")
          .addClass("object-left")
          .removeClass("object-right");
        $div.animate({ width: first_w }, 500);
      }
    },
    mouseleave: function () {
      $("#footer-logo-light").animate(
        { width: $("#footer-logo-light").height() },
        500
      );
      setTimeout(() => {
        $(this)
          .find("> img:nth-of-type(1)")
          .attr("src", "./static/images/LOGOPACK/Artboard 1NN.png");
      }, 500);
    },
  });
});
