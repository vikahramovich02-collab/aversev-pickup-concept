function search_title_popup() {
    var $i = 0;
    $i = $('#title-search-results .quickSearch__wrapper').length;
    if ($i > 0) {
        $("#title-search-results").fadeIn();
    }
}
function search_title_popup_hide() {
    var $i = 0;
    $i = $('#title-search-results .quickSearch__wrapper').length;
    if ($i > 0) {
        $("#title-search-results").fadeOut();
    }
}

$(function () {

    $('body').on('click', '#js_search-form', function (e) {
        e.preventDefault();
        $("#search-form").submit();
    });

    $("body").on("click", '#search_page_form .custom-select-option', function () {
        setTimeout(function () {
            $("#search_page_form").closest("form").submit();
        }, 400);
    });

    $("body").on("keyup click", '#search-input, #search-form .custom-select-option', function () {
        setTimeout(function () {
            var i = $("#search-input"),
                $iv = $(i).val(),
                $il = $iv.length,
                form = $(i).closest('form'),
                fd = new FormData(form[0]);

            fd.set('siteId', BX.message('SITE_ID'));
            
            var tmpType = fd.getAll('type');

            if(tmpType == 'all') {
                fd.set('type','catalog');
            }

            var formUrl = "/ajax/fast_search.php",
                dataTYPE = 'html';
            if ($il > 2) {
                $.ajax({
                    type: "POST",
                    url: formUrl,
                    data: fd,
                    dataType: dataTYPE,
                    processData: false,
                    contentType: false,
                    success: function (dat) {
                        $("#title-search-results").html(dat);
                        search_title_popup();
                    }, fail: function (dat) {
                        console.log('test');
                    }
                });
            } else {
                search_title_popup_hide();
            }
        }, 400);
    });

    $('body').on("click", ".js-cookies__btn", function () {
        var formUrl = "/ajax/set_cookie.php",
            dataTYPE = 'json',
            item = $(this),
            data = { cookie: "Y" };

        $.ajax({
            type: "POST",
            url: formUrl,
            data: data,
            dataType: dataTYPE,
            success: function (dat) {
                window.location.reload();
            }
        });
    });

    $('body').on("click", "#test_start_btn", function () {
        var form = $("#test_start_form option:selected"),
            selec_val = parseInt(form.val());
        var button = $(".navigate-block").find("#test_start_btn");
        if (selec_val > 0) {
            $("#test_start_form .custom-select-opener").css('border-color', '#002F87');
            button.css('pointer-events', 'auto');
            $("#test_start_form").attr('action', form.attr("data-link"));
            $("#test_start_form .js-custom-select").attr('value', selec_val);
            setTimeout(function () {
                $('#test_start_form button').click();
            }, 1000);
        }
        else {
            $("#test_start_form .custom-select-opener").css('border-color', 'red');
            button.css('pointer-events', 'none');
        }
    });


    $('body').on("click", "#test_start_form .custom-select-option", function () {
        var selec_val = $(this).data('value');
        var button = $(".navigate-block").find("#test_start_btn");

        $("#test_start_form .custom-select-opener").css('border-color', '');

        if (selec_val > 0) {
            $("#test_start_form .custom-select-opener").css('border-color', '#002F87');
            button.css('pointer-events', 'auto');
        } else {
            $("#test_start_form .custom-select-opener").css('border-color', 'red');
            button.css('pointer-events', 'none');
        }
    });


    $("body").on("click", "#test-wr .swiper-button-next", function () {
        $("#next-submit").click();
    });

    $("body").on("click", "#test-wr .swiper-button-prev", function () {
        $("#prev-submit").click();
    });

    $("body").on("change", "#ORDER_PROP_2", function () {
        console.log('test keyup');
        var test = $('#ORDER_PROP_2').val();
        console.log(test);

        var text = test.replace(/ {1,}/g, " ");
        console.log(text);
        $('#ORDER_PROP_2').val(text);
    });

    $("a[href*='#']").on("click", function (e) {
        var anchor = $(this).attr('href');
        if (anchor.length > 1) {
            $('html, body').stop().animate({
                scrollTop: $(anchor).offset().top
            }, 777);
            e.preventDefault();
            return false;
        }
    });

});

// For horizontal scrolling within a block on non-touch devices
const mouseScrollingBlock = () => {
    const elements = document.querySelectorAll('.js-mouse-scrolling');
    if (!elements.length || document.documentElement.classList.contains('bx-touch')) {
        return
    }
    elements.forEach((element) => {
        let isDown = false;
        let startX;
        let scrollLeft;
        let isDragging = false;
        const DRAG_THRESHOLD = 10;
        const handleMouseDown = (e) => {
            if (e.button !== 0) return;
            isDown = true;
            isDragging = false;
            startX = e.pageX - element.offsetLeft;
            scrollLeft = element.scrollLeft;
        };
        const handleMouseMove = (e) => {
            if (!isDown) return;
            const x = e.pageX - element.offsetLeft;
            const walk = x - startX;
            if (Math.abs(walk) > DRAG_THRESHOLD) {
                if (!isDragging) {
                    isDragging = true;
                    element.style.cursor = 'grabbing';
                    element.style.userSelect = 'none';
                }
                e.preventDefault();
                element.scrollLeft = scrollLeft - walk * 2;
            }
        };
        const handleMouseUp = () => {
            isDown = false;
            element.style.cursor = 'grab';
            if (isDragging) {
                const blockClick = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    element.removeEventListener('click', blockClick, true);
                };
                element.addEventListener('click', blockClick, true);
            }
            setTimeout(() => {
                isDragging = false;
            }, 10);
        };
        element.addEventListener('mousedown', handleMouseDown);
        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseup', handleMouseUp);
        element.addEventListener('mouseleave', handleMouseUp);
        document.addEventListener('mouseup', handleMouseUp);
        element.style.cursor = 'grab';
        element.addEventListener('dragstart', (e) => e.preventDefault());
    })
};

//For curved zooming from 1920 to 1200
const zoomBlock = () => {
    const config = {
        selector: '[data-zoom]',
        minWidth: 1199,
        maxWidth: 1920,
        minZoom: 0.625,
        maxZoom: 1,
        method: 'zoom',
        debug: false
    };

    const blocks = document.querySelectorAll(config.selector);

    if (blocks.length === 0) {
        return;
    }

    const applyZoom = () => {
        const windowWidth = window.innerWidth;

        if (windowWidth <= config.minWidth) {
            blocks.forEach(block => {
                if (config.method === 'zoom') {
                    block.style.zoom = '1';
                } else {
                    block.style.transform = 'none';
                }
            });
            return;
        }

        let zoom;

        if (windowWidth >= config.maxWidth) {
            zoom = config.maxZoom;
        } else {
            zoom = windowWidth / config.maxWidth;
            zoom = Math.max(zoom, config.minZoom);
            zoom = Math.min(zoom, config.maxZoom);
        }

        blocks.forEach(block => {
            if (config.method === 'zoom') {
                block.style.zoom = zoom;
            } else {
                block.style.transform = `scale(${zoom})`;
                block.style.transformOrigin = 'top center';
            }
        });
    };

    let resizeTimer;
    const handleResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            applyZoom();
        }, 100);
    };

    applyZoom();
    window.addEventListener('resize', handleResize);

    if (config.debug) {
        return;
    }
};

document.addEventListener("DOMContentLoaded", function () {
    if (window.location.hash !== '' && window.location.hash !== '#') {
        if ($(window.location.hash).length > 0) {
            $('html, body').stop().animate({
                scrollTop: $(window.location.hash).offset().top
            }, 777);
        }
    }

    mouseScrollingBlock();
    zoomBlock();
});