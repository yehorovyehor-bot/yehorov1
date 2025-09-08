$(function(){  
  
    let header = $("header");  
    let header_top = $(".header_top");  
    let headerH = header.height();  
    let scrollPos = $(window).scrollTop();  

    $(window).on("scroll load resize", function(){  
        headerH = header.height();  
        scrollPos = $(this).scrollTop();  
        if (scrollPos > headerH){  
            header_top.addClass("fixed");  
        } else {  
            header_top.removeClass("fixed");  
        }  
    });  

    $("#burger").on("click", function(){  
        $("#menu").toggleClass("active");  
    });  

    $("#menu li a").on("click", function(){  
        $("#menu").removeClass("active");  
    });  
});
