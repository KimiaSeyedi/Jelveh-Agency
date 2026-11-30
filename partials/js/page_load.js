$(document).ready(function () {
  var element = $(".hhkk");
  var position = element.offset();
  var y = position.top;
  $(document).on('scroll',function(){
    var x = $(window).scrollTop() + (($(window).height() / 10) * 9)
    if ( x >= y){
        element.css({
            opacity: '1'
        }).addClass('animate__fadeInUp')
    }
  })

});
