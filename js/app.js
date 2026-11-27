$(window).on('load', function(){
    initMobileMenu();
    initPopup();
    initScrollUpButton();
    initSubscribeForm();
    initSmoothScroll();
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 0;
    if ($('html').scrollTop() > $(window).height() - TOP_OFFSET) {
        $('#scrollUpArrow').addClass('visible');
    }
    else {
        $('#scrollUpArrow').removeClass('visible');
    }
}

function initMobileMenu() {
    $('#menuButton').on('click', function() {
        $('#menuButton').toggleClass('active');
        $('#menuContainer').toggleClass('active');
    });
}

function initPopup() {
    $('#subscribePopupButton').on('click', function () {
        $('#overlay, #popupWindow').addClass('visible');
    });

    $('#closeButton').on('click', function () {
        $('#overlay, #popupWindow').removeClass('visible');
    });

    $('#popupWindow').on('click', function (event) {
        if (event.target === this) {
            $('#overlay, #popupWindow').removeClass('visible');
        }
    });
}

function initScrollUpButton() {
    $('#scrollUpArrow').on('click', function () {
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });
}

function initSubscribeForm() {
    $('#subscribeForm').on('submit', function (event) {
        if ($('#emailField').val().trim() === '') {
            event.preventDefault();

            $('#emailField').addClass('error');
            $('#errorMessage').removeClass('hidden');
        }
    });

    $('#emailField').on('click focus input', function () {
        $('#emailField').removeClass('error');
        $('#errorMessage').addClass('hidden');
    });
}

function initSmoothScroll() {
    $('.top_menu_wrapper .menu_link').on('click', function (event) {
        event.preventDefault();

        var target = $(this).attr('href');
        var topOffset = $(target).offset().top;

        if ($('.mobile_menu_background').is(':visible')) {
            topOffset -= $('.mobile_menu_background').outerHeight();
        }

        $('#menuButton, #menuContainer').removeClass('active');

        $('html, body').stop(true).animate({
            scrollTop: topOffset
        }, 800);
    });
}