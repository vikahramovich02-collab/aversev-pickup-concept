$('document').ready(function(){

    $('[data-open="cookie_consent"]').click(function(e){
        e.preventDefault();

        $('.page-settings-panel').hide();
        $.ajax({
            url: '/ajax/cookie_consent.php',
            type: "GET",
            data: {
                siteId: BX.message('SITE_ID'),
            },
            success: function (msg) {
                $('body').append(msg);
                $(document).find('#more-detail-popup').addClass('opened');
            }
        });

        $('body').addClass('locked');
        $('.popup__bg').removeAttr('hidden');
    });

    $(document).on('click', '#more-detail-popup .popup__close', function(e){
        e.preventDefault();

        $('#more-detail-popup').removeClass('opened');

        if ($('.popup.opened').length === 0) {
            $('body').removeClass('locked');
            $('.popup__bg').attr('hidden', '');
        }

        $('.page-settings-panel').show();
    });

    $('.popup__bg').click(function (e){
        $('#more-detail-popup').removeClass('opened');
        $('.page-settings-panel').show();
    });


    $(document).on('change', '#more-detail-popup .checkBlock__input', function(){
        let warningBlock = $(this).parent().parent().parent().parent().next();

        if (warningBlock.hasClass('option-alert'))
        {
            if ($(this).prop('checked'))
            {
                warningBlock.addClass('hide');
            }
            else
            {
                warningBlock.removeClass('hide');
            }
        }
    });

    $(document).on('click', '#save_cookie_consent', function(e){
        e.preventDefault();

        let cookieData = {'technic': 'true', 'marketing': 'false'};
        let cookieCheckbox = $('#more-detail-popup .popup__body :input').serializeArray();

        for(let i = 0, len = cookieCheckbox.length; i < len; i++)
        {
            cookieData[cookieCheckbox[i]['name']] = true;
        }

        $.ajax({
            url: '/ajax/set_cookie_consent.php',
            type: "POST",
            data: {cookie: cookieData},
            success: function (msg) {
                location.reload(true);
            }
        });

    });

});