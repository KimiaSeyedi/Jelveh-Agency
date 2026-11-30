$(document).ready(function () {
    $('.phone-btn').on({
        mouseenter : function() {
            $(this).addClass('fa-shake')
        },
        mouseleave : function () {
            $(this).removeClass('fa-shake')
        }
    })
})