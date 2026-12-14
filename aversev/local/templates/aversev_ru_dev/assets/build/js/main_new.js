const swiperMain = new Swiper('.swiper-main', {
	speed: 400,
	spaceBetween: 16,
	slidesPerView: 2.2,
	grabCursor: true,
	watchSlidesProgress: true,
	breakpoints: {
		330: {
			slidesPerView: 2.2,
		/* * /	spaceBetween: 20, /* */
			spaceBetween: 16,
		},
		500: {
			slidesPerView: 3.3,
		/* * /	spaceBetween: 24, /* */
			spaceBetween: 16,
		},
		600: {
			slidesPerView: 4.3,
			navigation: false,
		},
		1200: {
			slidesPerView: 5,
			spaceBetween: 32,
		},
		1400: {
			slidesPerView: 6,
		},
		1600: {
			slidesPerView: 7,
			spaceBetween: 24,
		},
	},
	navigation: {
		nextEl: '.offers__slider-btns .swiper-button-next',
		prevEl: '.offers__slider-btns .swiper-button-prev',
	},
})

const swiperHeroCountElements = $('.swiper-hero .swiper-slide').length
const hasSwiperContent = document.querySelector('.swiper-hero.swiper-content') !== null;
const swiperHero = new Swiper('.swiper-hero', {
	slidesPerView: 1,
	spaceBetween: 5,
	loop: true,
	observer: true,
	autoplay: {
		delay: 6000,
		disableOnInteraction: false,
	},
	watchOverflow: true,
	watchSlidesProgress: true,
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
	navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
})

const swiperHeroMobileCountElements = $('.swiper-hero_mobile .swiper-slide').length
const hasSwiperContentMobile = document.querySelector('.swiper-hero_mobile.swiper-content_mobile') !== null;
const swiperHeroMobile = new Swiper('.swiper-hero_mobile', {
	slidesPerView: 1,
	loop: swiperHeroMobileCountElements > 1,
	observer: true,
	autoplay: hasSwiperContentMobile ? false : {
		delay: 6000,
		disableOnInteraction: false,
	},
	watchOverflow: true,
	watchSlidesProgress: true,
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
})

const swiperBannersMobileCountElements = $('.swiper-banners_mobile .swiper-slide').length
const swiperBannersMobile = new Swiper('.swiper-banners_mobile', {
	slidesPerView: 1,
	loop: swiperBannersMobileCountElements > 1,
	spaceBetween: 32,
	observer: true,
	autoplay: {
		delay: 6000,
		disableOnInteraction: false,
	},
	watchOverflow: true,
	watchSlidesProgress: true,
	a11y: false,
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
})

const detailSwiperThumbs = new Swiper('.detailSwiperThumbs', {
	spaceBetween: 16,
	slidesPerView: 4,
	freeMode: true,
	watchSlidesProgress: true,
	mousewheel: {
		releaseOnEdges: true,
	},
	scrollbar: {
		el: '.swiper-scrollbar',
		draggable: true,
	},
})

if (document.querySelector('.detailSwiper')) {
	const slides = document.querySelectorAll('.detailSwiper .swiper-slide')
	const showNavigation = slides.length > 1

	const detailSwiper = new Swiper('.detailSwiper', {
		slidesPerView: 1.05,
		spaceBetween: 20,
		watchSlidesProgress: true,
		navigation: showNavigation ? {
			nextEl: '.detailSwiper .swiper-button-next',
			prevEl: '.detailSwiper .swiper-button-prev',
		} : false,
		breakpoints: {
			600: {
				slidesPerView: 1,
				spaceBetween: 0,
			},
		},

		thumbs: {
			swiper: ($('.detailSwiperThumbs').length > 0) ? detailSwiperThumbs : null,
		},
	})

	const nextButton = document.querySelector('.detailSwiper .swiper-button-next')
	const prevButton = document.querySelector('.detailSwiper .swiper-button-prev')

	if (!showNavigation && document.querySelectorAll('.detailSwiper .swiper-slide')) {
		if (nextButton) {
			nextButton.style.display = 'none'
		}
		if (prevButton) {
			prevButton.style.display = 'none'
		}

	}
}

function initSwiperWhenVisible(element, options) {
	if (!element || element.dataset.swiperInit === '1') {
		return null;
	}

	var runInit = function () {
		if (element.dataset.swiperInit === '1') {
			return null;
		}
		element.dataset.swiperInit = '1';
		return new Swiper(element, options);
	};

	if (!('IntersectionObserver' in window)) {
		return runInit();
	}

	var observer = new IntersectionObserver(function (entries, obs) {
		entries.forEach(function (entry) {
			if (!entry.isIntersecting) {
				return;
			}
			runInit();
			obs.disconnect();
		});
	}, {rootMargin: '250px 0px', threshold: 0.01});

	observer.observe(element);

	return null;
}

function initVideourokiHeaderSliders(root) {
	var scope = root || document;
	scope.querySelectorAll('._filter-video-slider').forEach(function (sliderEl) {
		initSwiperWhenVisible(sliderEl, {
			watchOverflow: true,
			watchSlidesProgress: true,
			breakpoints: {
				0: {
					slidesPerView: 'auto',
					spaceBetween: 32,
					navigation: false,
					autoplay: false,
				},
				1024: {
					autoplay: {
						delay: 4000,
						disableOnInteraction: false,
					},
					spaceBetween: 20,
					slidesPerView: 1,
					navigation: {
						nextEl: sliderEl.querySelector('.swiper-button-next'),
						prevEl: sliderEl.querySelector('.swiper-button-prev'),
					},
				},
				1201: {
					autoplay: {
						delay: 4000,
						disableOnInteraction: false,
					},
					spaceBetween: 20,
					slidesPerView: 2,
					navigation: {
						nextEl: sliderEl.querySelector('.swiper-button-next'),
						prevEl: sliderEl.querySelector('.swiper-button-prev'),
					},
				},
			},
		});
	});
}

var VIDEOUROKI_CLASS_MORE_URL = '/local/ajax/videouroki_class_more.php';

function shouldLoadMoreVideourokiClassSlider(sliderEl, swiper) {
	if (!sliderEl || sliderEl.dataset.videourokiHasMore !== '1' || sliderEl.dataset.videourokiLoading === '1') {
		return false;
	}
	if (!swiper || !swiper.slides || swiper.slides.length === 0) {
		return false;
	}
	if (swiper.isEnd) {
		return true;
	}
	var slidesPerView = swiper.params.slidesPerView;
	if (slidesPerView === 'auto') {
		return swiper.progress > 0.85;
	}
	var visible = Math.max(1, Math.round(Number(slidesPerView) || 1));
	return swiper.activeIndex + visible >= swiper.slides.length;
}

function loadMoreVideourokiClassSlider(sliderEl, swiper) {
	if (!shouldLoadMoreVideourokiClassSlider(sliderEl, swiper)) {
		return;
	}

	sliderEl.dataset.videourokiLoading = '1';
	var classValue = sliderEl.dataset.videourokiClass || '';
	var offset = parseInt(sliderEl.dataset.videourokiOffset || '0', 10);
	var limit = parseInt(sliderEl.dataset.videourokiLimit || '8', 10);

	$.ajax({
		url: VIDEOUROKI_CLASS_MORE_URL,
		method: 'GET',
		dataType: 'json',
		data: {
			class: classValue,
			offset: offset,
			limit: limit,
		},
	}).done(function (response) {
		if (!response || !response.success) {
			return;
		}

		var wrapper = sliderEl.querySelector('.swiper-wrapper');
		if (wrapper && response.html) {
			wrapper.insertAdjacentHTML('beforeend', response.html);
		}

		if (typeof response.offset === 'number') {
			sliderEl.dataset.videourokiOffset = String(response.offset);
		}
		sliderEl.dataset.videourokiHasMore = response.hasMore ? '1' : '0';

		if (swiper) {
			swiper.update();
			if (response.hasMore && shouldLoadMoreVideourokiClassSlider(sliderEl, swiper)) {
				loadMoreVideourokiClassSlider(sliderEl, swiper);
			}
		}
	}).always(function () {
		sliderEl.dataset.videourokiLoading = '0';
	});
}

function initVideourokiClassSliders(root) {
	var scope = root || document;
	scope.querySelectorAll('._filter-video-class-slider').forEach(function (sliderEl) {
		var itemWrap = sliderEl.closest('.class-wrapper__item');
		var navHost = itemWrap || sliderEl;
		var nextBtn = navHost.querySelector('.swiper-button-next');
		var prevBtn = navHost.querySelector('.swiper-button-prev');

		initSwiperWhenVisible(sliderEl, {
			watchOverflow: false,
			watchSlidesProgress: true,
			observer: true,
			observeParents: true,
			breakpoints: {
				0: {
					slidesPerView: 'auto',
					slidesPerGroup: 1,
					spaceBetween: 24,
					autoplay: false,
				},
				1024: {
					spaceBetween: 32,
					slidesPerView: 4,
					slidesPerGroup: 4,
					autoplay: false,
					navigation: {
						nextEl: nextBtn,
						prevEl: prevBtn,
					},
				},
			},
			on: {
				reachEnd: function (swiper) {
					loadMoreVideourokiClassSlider(sliderEl, swiper);
				},
				slideChange: function (swiper) {
					loadMoreVideourokiClassSlider(sliderEl, swiper);
				},
				progress: function (swiper, progress) {
					if (progress > 0.9) {
						loadMoreVideourokiClassSlider(sliderEl, swiper);
					}
				},
			},
		});

		if (nextBtn && !nextBtn.dataset.videourokiMoreBound) {
			nextBtn.dataset.videourokiMoreBound = '1';
			nextBtn.addEventListener('click', function () {
				window.setTimeout(function () {
					loadMoreVideourokiClassSlider(sliderEl, sliderEl.swiper);
				}, 120);
			});
		}
	});
}

function initVideourokiTagsSwipers(root) {
	var scope = root || document;
	scope.querySelectorAll('.swiperTags').forEach(function (el) {
		initSwiperWhenVisible(el, {
			spaceBetween: 16,
			slidesPerView: 'auto',
			grabCursor: true,
			touchRatio: 1,
		});
	});
}

window.initVideourokiListUi = function (root) {
	var container = root || document.getElementById('ajaxFilterContent');
	if (!container) {
		return;
	}
	initVideourokiClassSliders(container);
	initVideourokiTagsSwipers(container);
};

if (document.querySelector('._filter-video-slider')) {
	initVideourokiHeaderSliders(document);
}

const catalogHeroSwiperOneSlide = new Swiper('.catalog-hero__swiper-one-slide', {
	slidesPerView: 1,
	loop: false,
	watchOverflow: true,
	watchSlidesProgress: true,
})

if(document.querySelector('.catalog-hero__swiper-two-slides')) {
	const catalogHeroSwiperTwoSlides = new Swiper('.catalog-hero__swiper-two-slides', {
		slidesPerView: 1,
		spaceBetween: 0,
		watchOverflow: true,
		watchSlidesProgress: true,
		autoplay: {
			delay: 4000,
			disableOnInteraction: false,
		},
		pagination: {
			el: '.swiper-pagination',
		},
		breakpoints: {
			576: {
				slidesPerView: 2,
				spaceBetween: 20,
				pagination: false,
			},
		},
		loop: true
	})
	function twoHeroSwip() {
		var wW = window.outerWidth;
		if(wW <= 576 && catalogHeroSwiperTwoSlides) {
			catalogHeroSwiperTwoSlides.autoplay.start();
		} else if(catalogHeroSwiperTwoSlides) {
			catalogHeroSwiperTwoSlides.autoplay.stop();
		}
	}

	$(window).on('resize', function(){
		twoHeroSwip();
	});
	twoHeroSwip();
}

const newsSwiperThumbs = new Swiper('.swiper-news-thumbs', {
	spaceBetween: 8,
	slidesPerView: 4.2,
	freeMode: true,
	watchSlidesProgress: true,
	mousewheel: {
		releaseOnEdges: true,
	},
	scrollbar: {
		el: '.swiper-scrollbar',
		draggable: true,
	},
	breakpoints: {
		600: {
			slidesPerView: 4,
			spaceBetween: 16,
		},
		992: {
			slidesPerView: 6,
		},
	},
})

new Swiper('.swiper-news-with-thumbs', {
	slidesPerView: 1,
	watchSlidesProgress: true,
	thumbs: {
		swiper: newsSwiperThumbs,
	},
	navigation: {
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},
})

//benefit_more

const benefitSlides = document.querySelectorAll('.benefitSwiper .swiper-slide')

if (benefitSlides.length > 2) {
	const benefitSwiper = new Swiper('.benefitSwiper', {
		slidesPerView: 2.35,
		spaceBetween: 0,
		watchSlidesProgress: true,
		initialSlide: 0,
		freeMode: true,
		mousewheel: {
			releaseOnEdges: true,
		},
		scrollbar: {
			el: '.swiper-scrollbar',
			draggable: true,
		},
		breakpoints: {
			380: {
				slidesPerView: 2.2,
				spaceBetween: 0,
			},
			600: {
				slidesPerView: 2.2,
				spaceBetween: 0,
			},
		},
	})
}
var benefitBasketSwiper = false;
function initSwipersBasket() {
	const basketBenenefitSlides = document.querySelectorAll('.basket-benefit__inner:not(.withSwiper) .benefitBasketSwiper .swiper-slide')
	if (basketBenenefitSlides.length > 2) {
		 benefitBasketSwiper = new Swiper('.basket-benefit__inner:not(.withSwiper) .benefitBasketSwiper', {
			slidesPerView: 1.15,
			spaceBetween: 0,
			watchSlidesProgress: true,
			initialSlide: 0,
			freeMode: true,
			mousewheel: {
				releaseOnEdges: true,
			},
			scrollbar: {
				el: '.swiper-scrollbar',
				draggable: true,
			},
			breakpoints: {
				482: {
					slidesPerView: 2.15,
					spaceBetween: 0,
				},
			},
		})
	}
}
$(window).on('load', function(){
	var wW = window.innerWidth;
	if(wW < 480) {
	} else if(!benefitBasketSwiper) {
		initSwipersBasket()
	}

	initFaqAccordion(document);
});

$(window).on('resize', function(){
	var wW = window.innerWidth;
	if(wW < 480 && benefitBasketSwiper) {
		benefitBasketSwiper.destroy();
		benefitBasketSwiper = false;
	} else if(wW > 479 && !benefitBasketSwiper) {
		initSwipersBasket()
	}
});

var benefitBasketSwiperNews = false;
function initSwipersBasketNews() {
	const basketBenenefitSlidesNews = document.querySelectorAll('.basket-benefit__inner.withSwiper .benefitBasketSwiper .swiper-slide')
	if (basketBenenefitSlidesNews.length > 2) {
		benefitBasketSwiperNews = new Swiper('.basket-benefit__inner.withSwiper .benefitBasketSwiper', {
			slidesPerView: 2.25,
			spaceBetween: 20,
			watchSlidesProgress: true,
			initialSlide: 0,
			freeMode: true,
			mousewheel: {
				releaseOnEdges: true,
			},
			scrollbar: {
				el: '.swiper-scrollbar',
				draggable: true,
			},
			breakpoints: {
				/* * /
				361: {
					slidesPerView: 1.95,
					spaceBetween: 20,
				},
				/* */
				481: {
					slidesPerView: 2.15,
					spaceBetween: 0,
				},
			},
		})
	}
}
initSwipersBasketNews()
//** ****************************************************************** */

const accordeonFilter = () => {
	const EL_triggerBtn = document.querySelectorAll('.js-accordeon__title')
	const EL_triggerBtn_mainInfo = document.querySelector('.accordeon__title--main-info')
	const EL_triggerBtn_descr = document.querySelector('.accordeon__title--description')
	const EL_triggerBtn_charact = document.querySelector('.accordeon__title--characteristics')

	if (document.querySelector('.detail-page-download') && window.innerWidth <= 1280) {
		EL_triggerBtn_mainInfo.classList.remove('active')
		EL_triggerBtn_mainInfo.nextElementSibling.classList.remove('active')
	}

	if (document.querySelector('.detail-page-download') && window.innerWidth <= 1024) {
		if(typeof EL_triggerBtn_descr != 'undefined') {
			EL_triggerBtn_descr.classList.remove('active')
			EL_triggerBtn_descr.nextElementSibling.classList.remove('active')
		}
	}

	if (document.querySelector('.catalog-detail-page') && window.innerWidth <= 1280) {
		if(typeof EL_triggerBtn_descr != 'undefined') {
			EL_triggerBtn_charact.classList.remove('active')
			EL_triggerBtn_charact.nextElementSibling.classList.remove('active')
		}
	}

	EL_triggerBtn.forEach((item) => {
		item.addEventListener('click', () => {
			item.classList.toggle('active')
			item.nextElementSibling.classList.toggle('active')
		})
	})
}

const accordeonFooter = () => {
	const windowInnerWidth = document.documentElement.clientWidth
	const EL_triggerBtn = document.querySelectorAll('.js-footer-menu__title')

	const footerUpdateItems = []

	EL_triggerBtn.forEach((item) => {
		const hasFooterUpdate = item.closest('.footer--update')
		const breakpoint = hasFooterUpdate ? 600 : 576

		if (windowInnerWidth > breakpoint) {
			return
		}

		if (hasFooterUpdate) {
			footerUpdateItems.push(item)
		}

		item.addEventListener('click', () => {
			item.classList.toggle('active')
			item.nextElementSibling.classList.toggle('active')
		})
	})

	footerUpdateItems.slice(0, 2).forEach((item) => {
		item.classList.add('active')
		item.nextElementSibling.classList.add('active')
	})
}

const closeFilter = () => {
	const EL_filter = document.querySelector('.js-accordeon')
	const EL_closeFilter = document.querySelector('.js-accordeon__close')

	if (EL_filter && EL_closeFilter) {
		EL_closeFilter.addEventListener('click', () => {
			document.body.style.overflow = 'auto'
			EL_filter.style.display = 'none'
		})
	}
}

const closeMobileSort = () => {
	const EL_sort = document.querySelector('.js-mobile-sort')
	const EL_closeMobileSort = document.querySelector('.js-mobile-sort__close')

	if (EL_sort && EL_closeMobileSort) {
		EL_closeMobileSort.addEventListener('click', () => {
			document.body.style.overflow = 'auto'
			EL_sort.style.display = 'none'
		})
	}
}

const filterFormHandler = () => {
	const EL_filterForm = document.querySelector('.js-accordeon form')
	const EL_btnGroup = document.querySelector('.filter__btn-group')

	if (EL_filterForm && EL_btnGroup) {
		EL_filterForm.addEventListener('change', () => {
			EL_btnGroup.style.display = 'flex'
			EL_filterForm.style.paddingBottom = '90px'
		})

		EL_filterForm.addEventListener('reset', () => {
			EL_btnGroup.style.display = 'none'
			EL_filterForm.style.paddingBottom = '0'
		})
	}
}

const counter = () => {
	const EL_counter = document.querySelector('.js-counter')
	const EL_counterBtnMinus = document.querySelector('.js-minus')
	const EL_counterBtnPlus = document.querySelector('.js-plus')

	if (EL_counter && EL_counterBtnMinus && EL_counterBtnPlus) {
		EL_counterBtnMinus.addEventListener('click', () => {
			const counterValue = EL_counter.value
			if (counterValue > 1) {
				EL_counter.value = +counterValue - 1
				EL_counter.dispatchEvent(new Event('input'))
			}
		})

		EL_counterBtnPlus.addEventListener('click', () => {
			const counterValue = EL_counter.value
			EL_counter.value = +counterValue + 1
			EL_counter.dispatchEvent(new Event('input'))
		})
	}
}

const cookies = () => {
	const EL_cookiesBlock = document.querySelector('.js-cookies')
	const EL_cookiesBtn = document.querySelector('.js-cookies__btn')

	if (EL_cookiesBlock && EL_cookiesBtn) {
		EL_cookiesBtn.addEventListener('click', () => {
			EL_cookiesBlock.style.display = 'none'
		})
	}
}

const hideBreadcrumbsElements = () => {
	const EL_breadcrumbs = document.querySelector('.js-breadcrumbs')
	if (EL_breadcrumbs) {
		const EL_breadcrumbsElements = EL_breadcrumbs.querySelectorAll('li')

		if (EL_breadcrumbs && EL_breadcrumbsElements) {
			EL_breadcrumbsElements.forEach((item, index) => {
				if (index < EL_breadcrumbsElements.length - 2) {
					item.style.display = 'none'
				}
			})
		}
	}
}

const showFilter = () => {
	const EL_filter = document.querySelector('.js-accordeon')
	const EL_showFilter = document.querySelector('.js-filter__show')

	if (EL_showFilter) {
		EL_showFilter.addEventListener('click', () => {
			document.body.style.overflow = 'hidden'
			EL_filter.style.display = 'block'
		})
	}
}

const openMobileFilterSelects = () => {
	var modal = document.querySelector('._filter__content.hidden');
	if (!modal) return;
	modal.querySelectorAll('.js-multiselect-container').forEach(function (el) {
		el.classList.add('is-open');
	});
};

const initFilterMobileException = () => {
	if (window.innerWidth > 1023) return;
	var button = document.querySelector('.js-filter-mobile-open');
	var modal = document.querySelector('._filter__content.hidden');
	var close = document.querySelector('.js-filter__close');

	if (button) {
		button.addEventListener('click', (e) => {
			if (button && modal) {
				modal.style.display = 'block';
				document.body.classList.add("locked")
				openMobileFilterSelects();
			}
		})
	}

	if (close) {
		close.addEventListener('click', (e) => {
			e.preventDefault();

			var modal = document.querySelector('._filter__content.hidden');
			var close = document.querySelector('.js-filter__close');

			if (close && modal) {
				modal.style.display = 'none';
				document.body.classList.remove("locked")
			}
		})
	}



	$('.js-filter-mobile-open').each(function () {
		console.log('0')
		var $el = $(this);
		if ($el.find('._filter__content.hidden').length) {
			$el.style = 'display: block';
		}
	});
}

const showMobileSort = () => {
	const EL_sort = document.querySelector('.js-mobile-sort')
	const EL_showSort = document.querySelector('.js-mobile-sort__show')

	if (EL_sort && EL_showSort) {
		EL_showSort.addEventListener('click', () => {
			document.body.style.overflow = 'hidden'
			EL_sort.style.display = 'block'
		})
	}
}

const showCatalog = () => {
	const parrent = '.js-custom-dropdown'
	const customDropdownList = '.js-custom-dropdown__list'
	const EL_customDropdownList = document.querySelectorAll('.js-custom-dropdown__list')
	const EL_customDropdownBtn = document.querySelectorAll('.js-custom-dropdown__btn')

	const EL_headerDropdownMenu = document.querySelector('.js-header-dropdown-menu')
	const EL_headerDropdownBtn = document.querySelector('.js-header-dropdown-btn')

    const EL_overlay = document.querySelector('.js-overlay')

	const EL_mobileMenu = document.querySelector('.js-mobile-menu')
	const EL_customDropdownBtnMobile = document.querySelector('.js-custom-dropdown__btn--mobile')
	const EL_customDropdownBtnClose = document.querySelector('.js-custom-dropdown__btn--close')

	if (window.screen.width > 1024) {
		EL_customDropdownBtn.forEach((item) => {
			item.addEventListener('mouseenter', () => {
				if (item.closest(parrent)) {
					item.closest(parrent).querySelector(customDropdownList)?.classList?.add('active')
				}
			})
			item.addEventListener('mouseleave', () => {
				if (item.closest(parrent)) {
					item.closest(parrent).querySelector(customDropdownList)?.classList?.remove('active')
				}
			})
		})
	} else {
		EL_customDropdownBtn.forEach((item) => {
			item.addEventListener('click', () => {
				if (item.closest(parrent)) {
					item.closest(parrent).querySelector(customDropdownList)?.classList?.toggle('active')
				}
			})
		})
	}

	const activateByDataId = (dataId) => {
		if (!EL_headerDropdownMenu || !dataId) return;

		const allNested = EL_headerDropdownMenu.querySelectorAll('.js-header-dropdown-menu-nested');
		const allNestedRight = EL_headerDropdownMenu.querySelectorAll('.js-header-dropdown-menu-nested-right');

		allNested.forEach(el => el.classList.remove('active'));
		allNestedRight.forEach(el => el.classList.remove('active'));

		const targetNested = EL_headerDropdownMenu.querySelector(
			`.js-header-dropdown-menu-nested[data-id="${dataId}"]`
		);
		const targetNestedRight = EL_headerDropdownMenu.querySelector(
			`.js-header-dropdown-menu-nested-right[data-id="${dataId}"]`
		);

		if (targetNested) {
			targetNested.classList.add('active');
		}
		if (targetNestedRight) {
			targetNestedRight.classList.add('active');
		}
	};

	const activateFirstItem = () => {
		if (!EL_headerDropdownMenu) return;

		const firstNested = EL_headerDropdownMenu.querySelector('.js-header-dropdown-menu-nested');
		if (firstNested) {
			const firstDataId = firstNested.getAttribute('data-id');
			if (firstDataId) {
				activateByDataId(firstDataId);
			}
		}
	};

	if (EL_headerDropdownBtn) {
		EL_headerDropdownBtn.addEventListener('click', () => {
			if (EL_headerDropdownMenu) {
				const isOpening = !EL_headerDropdownBtn.classList.contains('open');
				EL_headerDropdownBtn.classList.toggle('open');
				EL_headerDropdownMenu.classList.toggle('show');
				if (isOpening) {
					setTimeout(() => {
						activateFirstItem();
					}, 50);
				}
			}
		});

		if (EL_overlay) {
			EL_overlay.addEventListener('click', () => {
				EL_headerDropdownBtn.classList.remove('open');
				EL_headerDropdownMenu.classList.remove('show');
				if (EL_headerDropdownMenu) {
					const allNested = EL_headerDropdownMenu.querySelectorAll('.js-header-dropdown-menu-nested');
					const allNestedRight = EL_headerDropdownMenu.querySelectorAll('.js-header-dropdown-menu-nested-right');
					allNested.forEach(el => el.classList.remove('active'));
					allNestedRight.forEach(el => el.classList.remove('active'));
				}
			});
		}
	}

	if (EL_headerDropdownMenu) {
		const nestedItems = EL_headerDropdownMenu.querySelectorAll('.js-header-dropdown-menu-nested');
		nestedItems.forEach(item => {
			item.addEventListener('mouseenter', () => {
				const dataId = item.getAttribute('data-id');
				if (dataId) {
					activateByDataId(dataId);
				}
			});
		});
	}

	if (EL_customDropdownBtnMobile) {
		EL_customDropdownBtnMobile.setAttribute('style', 'opacity: 1;')
		EL_customDropdownBtnMobile.addEventListener('click', () => {
			EL_mobileMenu.style.display = 'block'
			EL_customDropdownBtnMobile.setAttribute('style', 'display: none !important;')
			EL_customDropdownBtnClose.setAttribute('style', 'display: block !important;')
			document.body.style.overflow = 'hidden'
		})

		EL_customDropdownBtnClose.addEventListener('click', () => {
			EL_mobileMenu.style.display = 'none'
			EL_customDropdownBtnMobile.setAttribute('style', 'display: block !important; opacity: 1;')
			EL_customDropdownBtnClose.setAttribute('style', 'display: none !important;')
			document.body.style.overflow = 'auto'
		})
	}

	EL_customDropdownList.forEach((item) => {
		item.addEventListener('mouseenter', () => {
			if (item.closest(parrent)) {
				item.closest(parrent).querySelector(customDropdownList).classList.add('active')
			}
		})
		item.addEventListener('mouseleave', () => {
			if (item.closest(parrent)) {
				item.closest(parrent).querySelector(customDropdownList).classList.remove('active')
			}
		})
	})

	const menuWraps = document.querySelectorAll('.js-mobile-menu-wrap');
	menuWraps.forEach(wrap => {
		const title = wrap.querySelector('.js-mobile-menu-title');
		const list = wrap.querySelector('.js-mobile-menu-list');
		title.addEventListener('click', function() {
			list.classList.toggle('active');
		});
	});
}

const changeButtonsBlockPosition = () => {
	const EL_block = document.querySelector('.js-buttons-block')
	const EL_blockForAppend = document.querySelector('.for-append')

	if (EL_block && EL_blockForAppend) {
		const tpl = EL_block
		EL_block.remove()

		EL_blockForAppend.appendChild(tpl)
	}
}

/** Checkout accordion: expanded section keeps the form open; collapsed + valid shows summary / hides body */
const CHECKOUT_SECTION_EXPANDED = 'checkout-section-expanded'
const CHECKOUT_SECTION_USER_EXPANDED = 'data-checkout-section-user-expanded'
const CHECKOUT_SECTION_MANUAL_OPEN = 'data-checkout-section-manual-open'
const CHECKOUT_AUTO_COLLAPSE_CONTACTS = 'data-checkout-contacts-auto-collapse-done'
const CHECKOUT_AUTO_COLLAPSE_PAYMENT = 'data-checkout-payment-auto-collapse-done'

function checkoutSectionUserOpened(block) {
	return block && block.getAttribute(CHECKOUT_SECTION_USER_EXPANDED) === 'Y'
}

function checkoutSectionManualOpen(block) {
	return block && block.getAttribute(CHECKOUT_SECTION_MANUAL_OPEN) === 'Y'
}

function checkoutSectionMarkUserExpanded(block, expanded) {
	if (!block) {
		return
	}
	if (expanded) {
		block.setAttribute(CHECKOUT_SECTION_USER_EXPANDED, 'Y')
	} else {
		block.removeAttribute(CHECKOUT_SECTION_USER_EXPANDED)
	}
}

function checkoutAutoCollapseContactsDone(block) {
	return block && block.getAttribute(CHECKOUT_AUTO_COLLAPSE_CONTACTS) === 'Y'
}

function checkoutAutoCollapsePaymentDone(block) {
	return block && block.getAttribute(CHECKOUT_AUTO_COLLAPSE_PAYMENT) === 'Y'
}

function checkoutMarkAutoCollapseContactsDone(block, done) {
	if (!block) {
		return
	}
	if (done) {
		block.setAttribute(CHECKOUT_AUTO_COLLAPSE_CONTACTS, 'Y')
	} else {
		block.removeAttribute(CHECKOUT_AUTO_COLLAPSE_CONTACTS)
	}
}

function checkoutMarkAutoCollapsePaymentDone(block, done) {
	if (!block) {
		return
	}
	if (done) {
		block.setAttribute(CHECKOUT_AUTO_COLLAPSE_PAYMENT, 'Y')
	} else {
		block.removeAttribute(CHECKOUT_AUTO_COLLAPSE_PAYMENT)
	}
}

function getCheckoutStepCircles() {
	return document.querySelectorAll('.js-order-item .steps .circle')
}

function applyDeliveryBlockLayout(deliveryBlock, expanded) {
	const body = deliveryBlock.querySelector('.orderBlock__body')
	const resultWrap = deliveryBlock.querySelector('.orderBlock__body-result')
	const circles = getCheckoutStepCircles()
	const deliveryValid = circles[0] && circles[0].classList.contains('valid')
	const tab = (typeof window.orderVisibleTab === 'string' && window.orderVisibleTab)
		? window.orderVisibleTab
		: ''

	if (expanded) {
		if (body) {
			body.removeAttribute('hidden')
			body.style.display = ''
		}
		if (resultWrap) {
			resultWrap.classList.add('hidden')
			resultWrap.setAttribute('hidden', '')
		}
		deliveryBlock.querySelectorAll('.j-choose-delivery').forEach((btn) => {
			btn.classList.remove('hidden')
		})
		return
	}

	if (!deliveryValid) {
		if (body) {
			body.removeAttribute('hidden')
			body.style.display = ''
		}
		if (resultWrap) {
			resultWrap.classList.add('hidden')
			resultWrap.setAttribute('hidden', '')
		}
		deliveryBlock.querySelectorAll('.j-choose-delivery').forEach((btn) => {
			btn.classList.remove('hidden')
		})
		return
	}

	if (body) {
		body.setAttribute('hidden', '')
	}
	if (resultWrap) {
		resultWrap.classList.remove('hidden')
		resultWrap.removeAttribute('hidden')
		if (tab) {
			resultWrap.querySelectorAll('[data-delivery]').forEach((el) => {
				if (el.getAttribute('data-delivery') === tab) {
					el.removeAttribute('hidden')
				} else {
					el.setAttribute('hidden', '')
				}
			})
		}
	}
	deliveryBlock.querySelectorAll('.j-choose-delivery').forEach((btn) => {
		btn.classList.add('hidden')
	})
}

function openNextStep () {
	const deliveryBlock = document.querySelector('#ORDER_FORM .delivery_block')
	const orderBlockPersonal = document.querySelector('#ORDER_FORM .orderBlock-personal')
	const paysystemBlock = document.querySelector('#ORDER_FORM .paysystem_block')
	const circles = getCheckoutStepCircles()

	if (deliveryBlock) {
		const expanded = deliveryBlock.classList.contains(CHECKOUT_SECTION_EXPANDED)
		applyDeliveryBlockLayout(deliveryBlock, expanded)
	}

	const orderBlockPersonalBody = orderBlockPersonal ? orderBlockPersonal.querySelector('.orderBlock__body') : null
	const orderBlockPersonalHead = orderBlockPersonal ? orderBlockPersonal.querySelector('.orderBlock__head') : null
	const orderBlockPaymentBody = paysystemBlock ? paysystemBlock.querySelector('.orderBlock__body') : null
	const orderBlockPaymentHead = paysystemBlock ? paysystemBlock.querySelector('.orderBlock__head') : null

	const deliveryStepValid = circles[0] && circles[0].classList.contains('valid')
	const contactsValid = circles[1] && circles[1].classList.contains('valid')
	const paymentValid = circles[2] && circles[2].classList.contains('valid')

	if (orderBlockPersonalBody && orderBlockPersonal) {
		const expanded = orderBlockPersonal.classList.contains(CHECKOUT_SECTION_EXPANDED)
		const userOpened = checkoutSectionUserOpened(orderBlockPersonal)
		if (expanded || userOpened) {
			orderBlockPersonalBody.style.display = 'block'
			orderBlockPersonalBody.removeAttribute('hidden')
		} else if (!deliveryStepValid) {
			orderBlockPersonalBody.style.display = 'none'
		} else if (!contactsValid) {
			orderBlockPersonalBody.style.display = 'block'
			orderBlockPersonalBody.removeAttribute('hidden')
		} else {
			orderBlockPersonalBody.style.display = 'none'
		}
	}

	if (orderBlockPaymentBody && paysystemBlock) {
		const expanded = paysystemBlock.classList.contains(CHECKOUT_SECTION_EXPANDED)
		const userOpened = checkoutSectionUserOpened(paysystemBlock)
		if (!contactsValid) {
			orderBlockPaymentBody.style.display = 'none'
		} else if (!paymentValid) {
			orderBlockPaymentBody.style.display = 'block'
			orderBlockPaymentBody.removeAttribute('hidden')
		} else if (expanded || userOpened) {
			orderBlockPaymentBody.style.display = 'block'
			orderBlockPaymentBody.removeAttribute('hidden')
		} else {
			orderBlockPaymentBody.style.display = 'none'
		}
	}

	if (orderBlockPersonal && orderBlockPersonalHead) {
		orderBlockPersonal.style.boxShadow = contactsValid ? '0 10px 16px 0 #0000000F' : 'none'
		orderBlockPersonalHead.style.borderRadius = contactsValid ? '4px' : 'none'
	}

	if (paysystemBlock && orderBlockPaymentHead) {
		paysystemBlock.style.boxShadow = paymentValid ? '0 10px 16px 0 #0000000F' : 'none'
		orderBlockPaymentHead.style.borderRadius = paymentValid ? '4px' : 'none'
	}

	if (Array.from($('.steps .circle')).filter(item => item.classList?.value.includes('valid')).length === Array.from($('.steps .circle')).length) {
		$('.base-btn.basket__btn.j-submit').removeAttr('disabled')
	} else {
		$('.base-btn.basket__btn.j-submit').attr('disabled', '')
	}
}

/**
 * One-time auto-collapse after contacts / payment become valid (green),
 * unless the user opened the section via header (data-checkout-section-user-expanded).
 */
window.checkoutMarkAutoCollapseContactsDone = checkoutMarkAutoCollapseContactsDone
window.checkoutMarkAutoCollapsePaymentDone = checkoutMarkAutoCollapsePaymentDone

window.checkoutTryAutoCollapseAfterContactsValid = function (block) {
	if (!block) {
		return
	}
	const circles = document.querySelectorAll('.js-order-item .steps .circle')
	if (!circles[1] || !circles[1].classList.contains('valid')) {
		return
	}
	if (checkoutSectionUserOpened(block) || checkoutSectionManualOpen(block) || checkoutAutoCollapseContactsDone(block)) {
		return
	}
	block.classList.remove(CHECKOUT_SECTION_EXPANDED)
	checkoutMarkAutoCollapseContactsDone(block, true)
}

window.checkoutTryAutoCollapseAfterPaymentValid = function (block) {
	if (!block) {
		return
	}
	const circles = document.querySelectorAll('.js-order-item .steps .circle')
	if (!circles[2] || !circles[2].classList.contains('valid')) {
		return
	}
	if (checkoutSectionUserOpened(block) || checkoutSectionManualOpen(block) || checkoutAutoCollapsePaymentDone(block)) {
		return
	}
	block.classList.remove(CHECKOUT_SECTION_EXPANDED)
	checkoutMarkAutoCollapsePaymentDone(block, true)
}

const changeHeaderPosition = () => {
	const EL_header = document.querySelector('.catalog-page h1, .favorites-page h1')
	const EL_blockForAppend = document.querySelector('.navigate-btns')

	if (EL_header && EL_blockForAppend) {
		const tpl = EL_header
		EL_header.remove()

		EL_blockForAppend.before(tpl)
	}
}

// const accordeonPromocode = () => {
// 	const EL_triggerBtn = document.querySelector('.j-show-promocode');

// 	if (EL_triggerBtn) {
// 		EL_triggerBtn.addEventListener('click', () => {
// 			const body = EL_triggerBtn.nextElementSibling;
// 			EL_triggerBtn.setAttribute('hidden', '');
// 			body.style.height = body.scrollHeight + 'px';

// 			EL_triggerBtn.remove();
// 		});
// 	}
// };

const orderActions = () => {
	const summaryDelivery = document.querySelector('.j-chosen-delivery')
	const summaryPayment = document.querySelector('.j-chosen-payment')
	const summaryContacts = document.querySelector('.j-chosen-contacts')
	const summarySubmit = document.querySelector('.j-submit')

	const orderSections = 3
	let filledSections = []

	const orders = document.querySelectorAll('.js-order-item')
	let visibleTab = ''
	window.orderVisibleTab = ''
	window.setOrderVisibleTab = function (tab) {
		visibleTab = tab
		window.orderVisibleTab = tab
		if (typeof window.syncCheckoutOrderProp6ForActiveTab === 'function') {
			window.syncCheckoutOrderProp6ForActiveTab()
		}
	}

	window.logCheckoutEvropochtaOfficesRaw = function () {}
	const CHECKOUT_DELIVERY_FINALIZE_DELAY_MS = 500
	const CHECKOUT_DELIVERY_MOBILE_MAX_WIDTH_PX = 1200

	function isCheckoutDeliveryMobileLayout() {
		return window.innerWidth <= CHECKOUT_DELIVERY_MOBILE_MAX_WIDTH_PX
	}

	function resolveCheckoutDeliveryTabKey(tabKey) {
		return tabKey || visibleTab || window.orderVisibleTab || ''
	}

	function closeCheckoutDeliveryPopup(orderBlock, tabKey) {
		if (!orderBlock || !isCheckoutDeliveryMobileLayout()) {
			return
		}

		const tab = resolveCheckoutDeliveryTabKey(tabKey)
		orderBlock.querySelectorAll('.deliveryPopup').forEach((popup) => {
			if (!tab || popup.dataset.delivery === tab) {
				popup.setAttribute('hidden', '')
			}
		})

		document.documentElement.classList.remove('locked')
		document.querySelector('.popup__bg')?.setAttribute('hidden', '')
	}

	function showCheckoutDeliveryResultOnMobile(parent, tabKey) {
		if (!parent || window.innerWidth >= 768) {
			return
		}

		const tab = resolveCheckoutDeliveryTabKey(tabKey)
		const formOrder = parent.querySelector('.orderBlock__body')
		const resultDeliveryBlock = parent.querySelector('.orderBlock__body-result')
		if (formOrder) {
			formOrder.setAttribute('hidden', '')
		}
		if (!resultDeliveryBlock) {
			return
		}

		resultDeliveryBlock.classList.remove('hidden')
		resultDeliveryBlock.removeAttribute('hidden')
		const visibleResultBlock = tab
			? resultDeliveryBlock.querySelector(`[data-delivery="${tab}"]`)
			: null
		if (visibleResultBlock) {
			visibleResultBlock.removeAttribute('hidden')
			Array.from(visibleResultBlock.parentNode.children).forEach((item) => {
				if (item !== visibleResultBlock) {
					item.setAttribute('hidden', '')
				}
			})
		}
	}

	function clearCheckoutDeliveryIdSelection() {
		document.querySelectorAll('input[name="DELIVERY_ID"]').forEach((input) => {
			input.checked = false
		})
	}

	function resetCheckoutDeliveryProgress(parent) {
		if (parent) {
			parent.classList.remove('active')
			parent.classList.add(CHECKOUT_SECTION_EXPANDED)
		}
		document.querySelectorAll('#ORDER_FORM .orderBlock-personal, #ORDER_FORM .paysystem_block').forEach((el) => {
			el.classList.remove(CHECKOUT_SECTION_EXPANDED)
			checkoutSectionMarkUserExpanded(el, false)
			el.removeAttribute(CHECKOUT_SECTION_MANUAL_OPEN)
			checkoutMarkAutoCollapseContactsDone(el, false)
			checkoutMarkAutoCollapsePaymentDone(el, false)
		})
		$('.steps .circle').eq(0).removeClass('valid')
		if (summarySubmit) {
			filledSections = filledSections.filter((item) => item !== 'delivery')
		}
		if (summaryDelivery) {
			summaryDelivery.setAttribute('hidden', '')
			const addressEl = summaryDelivery.querySelector('.j-address')
			if (addressEl) {
				addressEl.innerHTML = ''
			}
		}
		clearCheckoutDeliveryIdSelection()
	}

	window.resetCheckoutDeliveryProgress = resetCheckoutDeliveryProgress

	if (orders.length > 0) {
		orders.forEach((order) => {
			const payment = order.querySelectorAll('.j-order-payment')
			if (payment.length > 0) {
				for (let i = 0, len = payment.length; i < len; i++) {
					(function (currentIndex) {
						const item = payment[currentIndex]

						item.addEventListener('change', function () {
							if (item.checked) {
								if (summaryPayment) {
									summaryPayment.querySelector('.j-text').innerHTML =
										item.parentElement.querySelector('.orderRadio__title').innerHTML
									summaryPayment.removeAttribute('hidden')
								}

								const payBlock = item.closest('.orderBlock')
								payBlock.classList.add('active')
								$('.steps .circle').eq(2).addClass('valid')

								if (summarySubmit) {
									if (!filledSections.includes('payment')) {
										filledSections.push('payment')
									}
								}
							}

							openNextStep()
							if (item.checked && typeof window.checkoutTryAutoCollapseAfterPaymentValid === 'function') {
								const payBlock = item.closest('.orderBlock')
								window.checkoutTryAutoCollapseAfterPaymentValid(payBlock)
								openNextStep()
							}
						})
					})(i)
				}
			}

			/* доставка */
			function ensureCheckoutDeliveryScroll(root) {
				if (typeof SimpleBar === 'undefined' || !root) {
					return;
				}

				window.requestAnimationFrame(function () {
					root.querySelectorAll('.custom-scroll').forEach(function (el) {
						const instance = SimpleBar.instances.get(el);
						if (instance) {
							instance.recalculate();
							return;
						}

						new SimpleBar(el);
					});
				});
			}

			window.ensureCheckoutDeliveryScroll = ensureCheckoutDeliveryScroll;

			const deliveryTabBtn = order.querySelectorAll('.j-delivery-radio'),
				deliveryTabs = order.querySelectorAll('.orderBlock__body [data-delivery]')

			/* табы - выбор способа доставки */
			if (deliveryTabBtn.length > 0) {
				let free_delivery_ch_el = document.querySelector('.free_delivery_evro_ch');
				
				for (let i = 0, len = deliveryTabBtn.length; i < len; i++) {
					(function (currentIndex) {
						const item = deliveryTabBtn[currentIndex]
						item.addEventListener('change', function (event) {
							const target = event.target


							/* if (currentIndex == 2 && free_delivery_ch_el && free_delivery_ch_el instanceof Node) {
								free_delivery_ch_el.removeAttribute('hidden');

							} else if(currentIndex != 2 && free_delivery_ch_el && free_delivery_ch_el instanceof Node) {
								free_delivery_ch_el.setAttribute('hidden', '');
							} */
							
							const cityPropInput = document.getElementById('checkout-order-prop-6')
							if (cityPropInput && cityPropInput._tippy) {
								cityPropInput._tippy.hide()
							}
							if (typeof window.syncCheckoutOrderProp6ForActiveTab === 'function') {
								window.syncCheckoutOrderProp6ForActiveTab()
							}

							const parent = target.closest('.orderBlock')

							// Method card changed: drop any prior DELIVERY_ID / completed state
							// so UI and form stay in sync until the user picks a point/address.
							resetCheckoutDeliveryProgress(parent)
							openNextStep()

							//TODO: for fix without confirm button
							// $('.j-choose-delivery').removeClass('hidden')
							
							// $("input[name='ORDER_PROP_6']")[0]._tippy.hide()

							if (item.checked) {
								deliveryTabs.forEach((tab) => {
									if (tab.dataset.delivery === item.dataset.tab) {
										tab.removeAttribute('hidden')
										ensureCheckoutDeliveryScroll(tab)
										if (typeof window.setOrderVisibleTab === 'function') {
											window.setOrderVisibleTab(tab.dataset.delivery)
										} else {
											visibleTab = tab.dataset.delivery
											window.orderVisibleTab = visibleTab
										}
										if (item.dataset.tab === 'evropochta' && typeof window.logCheckoutEvropochtaOfficesRaw === 'function') {
											window.logCheckoutEvropochtaOfficesRaw('выбор способа доставки')
										}
										if (summaryDelivery) {
											summaryDelivery.setAttribute('hidden', '')
											summaryDelivery.querySelector('.j-text').innerHTML = `${item.parentElement.querySelector('.orderRadio__title').innerHTML
												} `// ${item.parentElement.querySelector('.text-s').innerHTML} - для вывода количество дней для доставки
											summaryDelivery.querySelector('.j-address').innerHTML = ''
										}
									} else {
										tab.setAttribute('hidden', '')
									}
								})

								if (window.innerWidth <= 1200) {
									document.documentElement.classList.add('locked')
									document.querySelector('.popup__bg')?.removeAttribute('hidden')
								}
							}
						})
					})(i)
				}

				/* таб - доставка курьером */
				const tabCourier = order.querySelector("[data-delivery='courier']")
				if (tabCourier) {
					const inputs = tabCourier.querySelectorAll('input[required]'),
						submit = tabCourier.querySelector('.j-choose-delivery')
					if (submit) {
						lookFilling(
							inputs,
							() => submit.removeAttribute('disabled'),
							() => submit.setAttribute('disabled', '')
						)
					}
				}

				/* таб - Пункты выдачи партнеров */
				const tabPartnerAversev = order.querySelector("[data-delivery='del-aversev']")
				if (tabPartnerAversev) {
					const submit = tabPartnerAversev.querySelector('.j-choose-delivery')
					if (submit) {
						lookChecked(tabPartnerAversev, () => submit.removeAttribute('disabled'))
					}
				}

				/* таб - Пункты выдачи партнеров */
				const tabPartner = order.querySelector("[data-delivery='partner']")
				if (tabPartner) {
					const submit = tabPartner.querySelector('.j-choose-delivery')
					if (submit) {
						lookChecked(tabPartner, () => submit.removeAttribute('disabled'))
					}

				}

				/* таб - Пункты выдачи Европочта */
				const tabEvro = order.querySelector("[data-delivery='evropochta']")
				if (tabEvro) {
					const submit = tabEvro.querySelector('.j-choose-delivery')
					if (submit) {
						lookChecked(tabEvro, () => submit.removeAttribute('disabled'))
					}
				}

				/* проверка заполненности всех input'ов с личными данными в заказе */
				const orderBlockPersonal = order.querySelector('.orderBlock-personal')
				if (orderBlockPersonal && !orderBlockPersonal.hasAttribute('data-checkout-contacts')) {
					const inputs = orderBlockPersonal.querySelectorAll('input[required]')
					lookFilling(
						inputs,
						() => {
							if (!summarySubmit) {
								return
							}
							if (!filledSections.includes('personal')) {
								filledSections.push('personal')
							}
							/* Always refresh aside contacts — not only the first fill */
							const nameValue = (inputs[0]?.value || '').trim()
							const phoneValue = inputs[1]?.value || ''
							const filledValues = `
								<div>
									<div class="basket__link j-text">${nameValue}</div>
									<div class="text-s opacity-0_5">${phoneValue}</div>
								</div>`
							$('.steps .j-chosen-contacts').eq(0).removeAttr('hidden').html(filledValues)
						},
						() => {
							orderBlockPersonal.classList.remove('active')
							openNextStep()

							$('.steps .circle').eq(1).removeClass('valid')
							if (summarySubmit) {
								filledSections = filledSections.filter((item) => item !== 'personal')
								$('.steps .j-chosen-contacts').eq(0).attr('hidden', '').empty()
							}
						}
					)
				}
			}
		})
	}

	// TODO: fix fithout button

	function formatCheckoutAsidePriceHtml(amount) {
		return window.formatCheckoutAsidePriceHtml(amount);
	}

	function processDeliverySelection(radio, parent, order) {
		const deliveryBlock = parent.querySelector('.orderBlock__body'),
			resultDeliveryBlock = parent.querySelector('.orderBlock__body-result'),
			visibleBlock = parent.querySelector(`[data-delivery="${visibleTab}"]`);


const radio_select = $(radio).parent().data('name');

if (visibleTab === 'partner' &&
    typeof window.updatePartnerDeliveryCardTerm === 'function') {
    window.updatePartnerDeliveryCardTerm(
        radio_select === 'Минск' ? 'Минск' : 'region'
    );
}

		if (radio_select == 'Минск') {
			$('.delivery_time').text('Выполнение заказа в течение 3 рабочих дней (после оплаты заказа).')
		} else {
			$('.delivery_time').text('Выполнение заказа в течение 14 рабочих дней (после оплаты заказа).')
		}

		let visibleResultBlock;

		if (resultDeliveryBlock) {
			visibleResultBlock = resultDeliveryBlock.querySelector(`[data-delivery="${visibleTab}"]`);
			showCheckoutDeliveryResultOnMobile(parent, visibleTab)
		}

		parent.classList.add('active');
		$('.steps .circle').eq(0).addClass('valid');

		const chooseBtn = parent.querySelector('.j-choose-delivery');
		if (chooseBtn) chooseBtn.classList.add('hidden');

		closeCheckoutDeliveryPopup(parent, visibleTab)

		const getSiblings = (element) => {
			return Array.from(element.parentNode.children).filter(child => child !== element);
		};

		let address = '',
			workTime = ''

		if (visibleTab === 'partner' || visibleTab === 'evropochta' || visibleTab === 'del-aversev') {
			address = radio.closest('label').querySelector('.j-delivery-address').innerHTML
			workTime = radio.closest('label').querySelector('.j-delivery-work').innerHTML

			if (visibleResultBlock && visibleResultBlock.hasAttribute('hidden')) {
				if (window.screen.width < 768) {
					visibleResultBlock.removeAttribute('hidden')
					const resultWorkEl = visibleResultBlock.querySelector('.j-delivery-work')
					if (resultWorkEl) {
						resultWorkEl.innerHTML = workTime
					}
					getSiblings(visibleResultBlock).map((item) => item.setAttribute('hidden', ''))
				}
			}
			if (visibleTab === 'del-aversev') {
				$('.delivery_summ').html(formatCheckoutAsidePriceHtml(0))
				if (visibleResultBlock) {
					var delivery_name = $(radio).parent().find('.j-delivery-address').text()
					visibleResultBlock.querySelector('#del-aversev_select').innerHTML = delivery_name
					$('#del-aversev_select').append(delivery_name)
					$('.address_select').attr('value', delivery_name)
				}
			}
			if (visibleTab === 'partner') {
				$('.delivery_summ').html(formatCheckoutAsidePriceHtml(0))
				if (visibleResultBlock) {
					var partner_name = $(radio).parent().find('.j-delivery-address').text()
					visibleResultBlock.querySelector('#partner_select').innerHTML = partner_name
					$('#partner_select').append(partner_name)
					$('.address_select').attr('value', partner_name)
				}
			}
			if (visibleTab === 'evropochta') {
				const evroId = $(radio).parent().find('.j-delivery-address').data('id')
				if (typeof window.requestEvropochtaTarif === 'function') {
					window.requestEvropochtaTarif(evroId)
				}
				// Чистим Автолайт
				$('#soa-property-66').val('')
				$('#order-street').val('')
				$('#order-house').val('')
				$('#order-corpus').val('')
				$('#order-flat').val('')
				$('#order-street-type').val('')
			}

			if (visibleResultBlock) {
				const resultAddressEl = visibleResultBlock.querySelector('.j-delivery-address')
				if (resultAddressEl) {
					resultAddressEl.innerHTML = address
				}
			}

			if (summaryDelivery) {
				summaryDelivery.querySelector('.j-address').innerHTML = address
				summaryDelivery.removeAttribute('hidden')
			}

			if (summarySubmit) {
				if (!filledSections.includes('delivery')) {
					filledSections.push('delivery')
				}
			}

			if (visibleTab === 'evropochta') {
				$('#soa-property-66').val('')
				$('#order-street').val('')
				$('#order-house').val('')
				$('#order-corpus').val('')
				$('#order-flat').val('')
				$('#order-street-type').val('')
			}
			else if (visibleTab !== 'courier') {
				var price_total = $('.price_total').data('price')
				var delivery_total = $('.delivery_summ').data('price')
				var result = parseFloat(price_total) + parseFloat(delivery_total)
				$('.price_total_select').html(formatCheckoutAsidePriceHtml(price_total))

				// Чистим Автолайт
				$('#soa-property-66').val('')
				$('#order-street').val('')
				$('#order-house').val('')
				$('#order-corpus').val('')
				$('#order-flat').val('')
				$('#order-street-type').val('')
			}

		}

		openNextStep()

	}

	document.addEventListener('change', (event) => {
		const target = event.target;

		if (target.type === 'radio' && target.name === 'DELIVERY_ID') { // проверьте name вашего инпута

			const parent = target.closest('.orderBlock');
			const order = target.closest('.js-order-item');

			closeCheckoutDeliveryPopup(parent, window.orderVisibleTab || visibleTab)
			setTimeout(() => processDeliverySelection(target, parent, order), CHECKOUT_DELIVERY_FINALIZE_DELAY_MS)

		}
	});

	// TODO: fix fithout button

	document.addEventListener('click', (event) => {
		const target = event.target



		/* клик по "подтвердить адрес" */
		if (target.classList.contains('j-choose-delivery')) {
			const order = target.closest('.js-order-item')

			const parent = target.closest('.orderBlock')
			const deliveryBlock = parent.querySelector('.orderBlock__body'),
				resultDeliveryBlock = parent.querySelector('.orderBlock__body-result'),
				visibleBlock = parent.querySelector(`[data-delivery="${visibleTab}"]`)

			if (!visibleBlock) {
				return
			}

			const radio = visibleBlock.querySelector('input:checked')

			// Без выбранного ПВЗ нельзя подтверждать: иначе скрываем body/result
			// и получаем пустой блок «Способ доставки» (типично при выборе с карты).
			if (!radio && (visibleTab === 'partner' || visibleTab === 'evropochta' || visibleTab === 'del-aversev')) {
				return
			}

const radio_select = $(radio).parent().data('name');

if (visibleTab === 'partner' &&
    typeof window.updatePartnerDeliveryCardTerm === 'function') {
    window.updatePartnerDeliveryCardTerm(
        radio_select === 'Минск' ? 'Минск' : 'region'
    );
}

			//Европочта

			if (radio_select == 'Минск' || radio_select == 'MINSK') {
				$('.delivery_time').text('Выполнение заказа в течение 3 рабочих дней (после оплаты заказа).')
			} else {
				$('.delivery_time').text('Выполнение заказа в течение 14 рабочих дней (после оплаты заказа).')
			}

			let visibleResultBlock

			if (resultDeliveryBlock) {
				visibleResultBlock = resultDeliveryBlock.querySelector(`[data-delivery="${visibleTab}"]`)
				showCheckoutDeliveryResultOnMobile(parent, visibleTab)
			}

			// visibleBlock.setAttribute('hidden', '')
			// deliveryBlock.setAttribute('hidden', '')

			//

		parent.classList.add('active')
		$('.steps .circle').eq(0).addClass('valid')
			$('.j-choose-delivery').addClass('hidden')

			closeCheckoutDeliveryPopup(parent, visibleTab)

			const getSiblings = (element) => {
				return Array.from(element.parentNode.children).filter(child => child !== element);
			};

			let address = '',
				workTime = ''

			if (visibleTab === 'partner' || visibleTab === 'evropochta' || visibleTab === 'del-aversev') {
				address = radio.closest('label').querySelector('.j-delivery-address').innerHTML
				const workNode = radio.closest('label').querySelector('.j-delivery-work')
				workTime = workNode ? workNode.innerHTML : ''

				if (visibleResultBlock && visibleResultBlock.hasAttribute('hidden')) {
					showCheckoutDeliveryResultOnMobile(parent, visibleTab)
					const resultWorkEl = visibleResultBlock.querySelector('.j-delivery-work')
					if (resultWorkEl) {
						resultWorkEl.innerHTML = workTime
					}
				} else if (visibleResultBlock) {
					const resultWork = visibleResultBlock.querySelector('.j-delivery-work')
					if (resultWork) {
						resultWork.innerHTML = workTime
					}
				}
				if (visibleTab === 'del-aversev') {
				$('.delivery_summ').html(formatCheckoutAsidePriceHtml(0))
				if (visibleResultBlock) {
					var delivery_name = $(radio).parent().find('.j-delivery-address').text()
					visibleResultBlock.querySelector('#del-aversev_select').innerHTML = delivery_name
					$('#del-aversev_select').append(delivery_name)
					$('.address_select').attr('value', delivery_name)
					}
				}
				if (visibleTab === 'partner') {
					$('.delivery_summ').html(formatCheckoutAsidePriceHtml(0))
					if (visibleResultBlock) {
					var partner_name = $(radio).parent().find('.j-delivery-address').text()
					visibleResultBlock.querySelector('#partner_select').innerHTML = partner_name
					$('#partner_select').append(partner_name)
					$('.address_select').attr('value', partner_name)
					}
				}
				if (visibleTab === 'evropochta') {
					var $evroAddrEl = $(radio).parent().find('.j-delivery-address')
					var evro_name = $evroAddrEl.text()
					var evro_order_address = (typeof window.getEvropochtaOrderAddressFromEl === 'function')
						? window.getEvropochtaOrderAddressFromEl($evroAddrEl)
						: evro_name
					var evroId = $evroAddrEl.data('id')
					if (visibleResultBlock) {
						const evroSuccess = visibleResultBlock.querySelector('#evro_punkt_success')
						if (evroSuccess) {
							evroSuccess.innerHTML = evro_name
						}
					}
					$('.address_select').attr('value', evro_order_address)
					$('#PROP_ADDRESS_7').attr('value', evro_order_address)
					$('#PROP_EVRO_ID').attr('value', evroId || '')
					$('#TIME_EVRO').attr('value', $(radio).parent().find('.j-delivery-work').text() || '')
					if (typeof window.requestEvropochtaTarif === 'function') {
						window.requestEvropochtaTarif(evroId)
					}

					// Чистим Автолайт
					$('#soa-property-66').val('')
					$('#order-street').val('')
					$('#order-house').val('')
					$('#order-corpus').val('')
					$('#order-flat').val('')
					$('#order-street-type').val('')
				}

			}
			// Курьер
			else if (visibleTab === 'courier') {
				address =
					'г. ' +
					visibleBlock.querySelector('.j-delivery-city').value +
					', ' +
					visibleBlock.querySelector('.j-delivery-street-type').value +
					' ' +
					visibleBlock.querySelector('.j-delivery-street').value +
					', д. ' +
					visibleBlock.querySelector('.j-delivery-house').value
				if (visibleBlock.querySelector('.j-delivery-corpus').value) {
					address += ', корп. ' + visibleBlock.querySelector('.j-delivery-corpus').value
				}
				if (visibleBlock.querySelector('.j-delivery-flat').value) {
					address += ', ' + visibleBlock.querySelector('.j-delivery-flat').value
				}


				if (visibleResultBlock) {
					visibleResultBlock.querySelector('#kurier_success').innerHTML = address
					$('.address_select').attr('value', address)
					$(".prop_address_basket").attr("value", $('#order-street').val())
					$(".prop_time_evro_id").attr("value", '')
					$(".prop_evro_id").attr("value", '')
				}

				if (visibleTab === 'courier') {
					$('.courier_checked').prop('checked', true)
				}
			}

			if (visibleResultBlock) {
				const resultAddressEl = visibleResultBlock.querySelector('.j-delivery-address')
				if (resultAddressEl) {
					resultAddressEl.innerHTML = address
				}
			}

			if (summaryDelivery) {
				summaryDelivery.querySelector('.j-address').innerHTML = address
				summaryDelivery.removeAttribute('hidden')
			}

			if (summarySubmit) {
				if (!filledSections.includes('delivery')) {
					filledSections.push('delivery')
				}
			}


			if (visibleTab === 'evropochta') {
				$('#soa-property-66').val('')
				$('#order-street').val('')
				$('#order-house').val('')
				$('#order-corpus').val('')
				$('#order-flat').val('')
				$('#order-street-type').val('')
			}
			else if (visibleTab !== 'courier') {
				var price_total = $('.price_total').data('price')
				var delivery_total = $('.delivery_summ').data('price')
				var result = parseFloat(price_total) + parseFloat(delivery_total)
				$('.price_total_select').html(formatCheckoutAsidePriceHtml(price_total))

				// Чистим Автолайт
				$('#soa-property-66').val('')
				$('#order-street').val('')
				$('#order-house').val('')
				$('#order-corpus').val('')
				$('#order-flat').val('')
				$('#order-street-type').val('')
			}
		}

		/* выбрать другой тип доставки */
		if (target.classList.contains('j-change-delivery')) {
			/* показываем основной блок с выбором способа доставки,
			 * скрываем результирующий */

			if (window.innerWidth <= 1200) {
				document.documentElement.classList.add('locked')
			}

			const order = target.closest('.js-order-item')
			const parent = target.closest('.orderBlock')
			if (parent) {
				parent.classList.add(CHECKOUT_SECTION_EXPANDED)
			}

			const deliveryBlock = order.querySelector('.orderBlock__body'),
				resultDeliveryBlock = order.querySelector('.orderBlock__body-result')

			if (window.screen.width < 768 && resultDeliveryBlock) {
				resultDeliveryBlock.setAttribute('hidden', '')
				const visibleResultTab = resultDeliveryBlock.querySelector(`[data-delivery="${visibleTab}"]`)
				if (visibleResultTab) {
					visibleResultTab.setAttribute('hidden', '')
				}
				deliveryBlock.removeAttribute('hidden')
				const visibleDeliveryTab = deliveryBlock.querySelector(`[data-delivery="${visibleTab}"]`)
				if (visibleDeliveryTab) {
					visibleDeliveryTab.removeAttribute('hidden')
				}

			}

			parent.classList.remove('active')
			$('.steps .circle').eq(0).removeClass('valid')

			if (summarySubmit) {
				filledSections = filledSections.filter((item) => item !== 'delivery')
			}
		}

		/* закрыть таб в доставкой (в моб версии - это попап) */
		const closeDeliveryBtn = target.closest('.j-close-delivery')
		if (closeDeliveryBtn) {
			const popup = closeDeliveryBtn.closest('.deliveryPopup')
			if (!popup) {
				return
			}
			const parent = popup.closest('.orderBlock')
			const order = popup.closest('.js-order-item')
			const checkedPvz = popup.querySelector('input[name="DELIVERY_ID"]:checked')

			popup.setAttribute('hidden', '')
			if (isCheckoutDeliveryMobileLayout()) {
				document.documentElement.classList.remove('locked')
				document.querySelector('.popup__bg')?.setAttribute('hidden', '')
			}

			if (checkedPvz && parent) {
				processDeliverySelection(checkedPvz, parent, order)
				return
			}

			const methodRadio = document.querySelector(`[data-tab="${popup.dataset.delivery}"]`)
			if (methodRadio) {
				methodRadio.checked = false
			}
			resetCheckoutDeliveryProgress(parent)
		}

		/* удалить товар */
		if (target.classList.contains('j-remove-good')) {
			const id = target.closest('.popup').querySelector('[name="good_id"]').value
			const good = document.querySelector(`[data-id="${id}"]`)
			good.parentElement.removeChild(good)
			closePopup()
		}

		/* изменить способ оплаты */
		if (target.classList.contains('j-change-method')) {
			event.preventDefault()
			const payBlock = target.closest('.orderBlock')
			payBlock.classList.remove('active')
			payBlock.classList.add(CHECKOUT_SECTION_EXPANDED)
			checkoutSectionMarkUserExpanded(payBlock, true)
			payBlock.setAttribute(CHECKOUT_SECTION_MANUAL_OPEN, 'Y')
			$('.steps .circle').eq(2).removeClass('valid')
			checkoutMarkAutoCollapsePaymentDone(payBlock, false)
			var current_order = $('#current_order').text()
			BX.fireEvent(BX(current_order), 'click')
		}

		/* изменить способ оплаты - назад */
		if (target.classList.contains('j-change-method-back')) {
			event.preventDefault()
			const payBlock = target.closest('.orderBlock')
			payBlock.classList.add('active')
			payBlock.classList.remove(CHECKOUT_SECTION_EXPANDED)
			checkoutSectionMarkUserExpanded(payBlock, false)
			payBlock.removeAttribute(CHECKOUT_SECTION_MANUAL_OPEN)
			$('.steps .circle').eq(2).addClass('valid')
		}

		// if (Array.from($('.steps .circle')).filter(item => item.classList?.value.includes('valid')).length === Array.from($('.steps .circle')).length) {
		// 	$('.base-btn.basket__btn.j-submit').removeAttr('disabled')
		// } else {
		// 	$('.base-btn.basket__btn.j-submit').attr('disabled', '')
		// }

		openNextStep()

	})

	function initCheckoutSectionAccordion() {
		const root = document.querySelector('#ORDER_FORM .js-order-item') || document.querySelector('.js-order-item')
		if (!root || root.dataset.checkoutAccordionBound === 'Y') {
			return
		}
		root.dataset.checkoutAccordionBound = 'Y'

		const circles = getCheckoutStepCircles()
		const deliveryValid = circles[0] && circles[0].classList.contains('valid')
		const contactsValid = circles[1] && circles[1].classList.contains('valid')
		const paymentValid = circles[2] && circles[2].classList.contains('valid')

		const deliveryBlock = root.querySelector('.delivery_block')
		const personalBlock = root.querySelector('.orderBlock-personal')
		const paysystemBlock = root.querySelector('.paysystem_block')

		if (deliveryBlock) {
			deliveryBlock.classList.add(CHECKOUT_SECTION_EXPANDED)
		}
		if (personalBlock) {
			if (contactsValid) {
				personalBlock.classList.remove(CHECKOUT_SECTION_EXPANDED)
				if (!checkoutSectionUserOpened(personalBlock)) {
					checkoutMarkAutoCollapseContactsDone(personalBlock, true)
				}
			} else {
				personalBlock.classList.add(CHECKOUT_SECTION_EXPANDED)
			}
		}
		if (paysystemBlock) {
			if (paymentValid) {
				paysystemBlock.classList.remove(CHECKOUT_SECTION_EXPANDED)
				if (!checkoutSectionUserOpened(paysystemBlock)) {
					checkoutMarkAutoCollapsePaymentDone(paysystemBlock, true)
				}
			} else if (contactsValid) {
				paysystemBlock.classList.add(CHECKOUT_SECTION_EXPANDED)
			} else {
				paysystemBlock.classList.remove(CHECKOUT_SECTION_EXPANDED)
			}
		}

		openNextStep()
		window.setTimeout(() => {
			openNextStep()
		}, 500)

		root.addEventListener('click', (event) => {
			const head = event.target.closest && event.target.closest(
				'.delivery_block > .orderBlock__head, .orderBlock-personal > .orderBlock__head, .paysystem_block > .orderBlock__head'
			)
			if (!head) {
				return
			}
			if (event.target.closest('a[href], button, input, select, textarea, label, .show_map')) {
				return
			}

			const block = head.closest('.orderBlock')
			if (!block) {
				return
			}

			const stepCircles = getCheckoutStepCircles()
			const cOk = stepCircles[1] && stepCircles[1].classList.contains('valid')

			if (block.classList.contains('paysystem_block') && !cOk) {
				return
			}

			const wasExpanded = block.classList.contains(CHECKOUT_SECTION_EXPANDED)
			block.classList.toggle(CHECKOUT_SECTION_EXPANDED)
			const nowExpanded = block.classList.contains(CHECKOUT_SECTION_EXPANDED)
			if (block.classList.contains('orderBlock-personal') || block.classList.contains('paysystem_block')) {
				checkoutSectionMarkUserExpanded(block, nowExpanded)
				if (nowExpanded && !wasExpanded) {
					block.setAttribute(CHECKOUT_SECTION_MANUAL_OPEN, 'Y')
				}
			}
			openNextStep()
		})
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initCheckoutSectionAccordion, { once: true })
	} else {
		window.setTimeout(initCheckoutSectionAccordion, 0)
	}
}

function lookFilling(inputs, positiveHandler, negativeHandler) {
	let filledInputs = []
	inputs.forEach((input, index) => {
		checkActions(input, index)

		input.addEventListener('blur', () => {
			checkActions(input, index)
		})
		/* Keep aside summary in sync when editing already-filled contacts */
		input.addEventListener('input', () => {
			checkActions(input, index)
		})
	})

	function checkActions(input, index) {
		if ((input.value.length > 0 && input.name !== 'ORDER_PROP_6')
			|| (input.value.length > 0 && input.name === 'ORDER_PROP_6' && window.isCityWasChanged === true)) {
			if (!filledInputs.includes(index)) {
				filledInputs.push(index)
			}
		} else {
			filledInputs = filledInputs.filter((item) => item !== index)
		}

		/* если заполнены все обязательные поля, то делаем кнопку активной */
		if (filledInputs.length === inputs.length) {
			positiveHandler()
		} else {
			negativeHandler()
		}
	}
}

function lookChecked(block, positiveHandler) {
	block.addEventListener('change', (event) => {
		const target = event.target
		if (target.type === 'radio' && target.checked) {
			positiveHandler()
		}
	})
}

/*
const range = () => {
  const EL_range = document.querySelector('.js-range');

  if (!EL_range) {
	return;
  }

  const EL_rangeText = document.querySelector('.range__row-text');
  const EL_rangeCount = document.querySelector('.range__row-text span');
  const EL_rangeActiveBg = document.querySelector('.range__row-active-bg');
  const EL_rangeInput = EL_range.querySelector('input');

  EL_rangeActiveBg.style.width = +EL_rangeInput.value + '%';
  EL_rangeText.style.backgroundImage = `linear-gradient(to right, white 0%, white ${EL_rangeInput.value}%, #00091A ${EL_rangeInput.value}%, #00091A)`

  if (EL_rangeInput.value <= 19) {
	EL_range.querySelector('.range__row-divider--0').classList.add('active');
	EL_range.querySelector('.percent--0').classList.add('active');
	EL_range.querySelector('.text--0').classList.add('active');
  }

  if (EL_rangeInput.value >= 20 && EL_rangeInput.value <= 40) {
	EL_range.querySelector('.range__row-divider--25').classList.add('active');
	EL_range.querySelector('.percent--25').classList.add('active');
	EL_range.querySelector('.text--25').classList.add('active');
  }

  if (EL_rangeInput.value >= 41 && EL_rangeInput.value <= 80) {
	EL_range.querySelector('.range__row-divider--50').classList.add('active');
	EL_range.querySelector('.percent--50').classList.add('active');
	EL_range.querySelector('.text--50').classList.add('active');
  }

  if (EL_rangeInput.value >= 81 && EL_rangeInput.value <= 99) {
	EL_range.querySelector('.range__row-divider--75').classList.add('active');
	EL_range.querySelector('.percent--75').classList.add('active');
	EL_range.querySelector('.text--75').classList.add('active');
  }

  if (EL_rangeInput.value >= 100) {
	EL_range.querySelector('.range__row-divider--100').classList.add('active');
	EL_range.querySelector('.percent--100').classList.add('active');
	EL_range.querySelector('.text--100').classList.add('active');
  }

  EL_rangeCount.innerHTML = EL_rangeInput.value;
};
*/
/*const myOrderSwitcher = () => {
  const EL_orderItem = document.querySelectorAll('.js-order-item');

  if (EL_orderItem) {
	EL_orderItem.forEach((item) => {
	  const EL_switchPayment = item?.querySelector('.js-payment-method');
	  const EL_switchDelivery = item.querySelector('.js-delivery-method');

	  const EL_payDeliveryBlock = item.querySelector('.js-pay-delivery-block');

	  const EL_payBlock = item.querySelector('.js-pay-block');
	  const EL_deliveryBlock = item.querySelector('.js-delivery-block');

	  const EL_switchPaymentBack = item.querySelector('.js-payment-method-back');
	  const EL_switchDeliveryBack = item.querySelector('.js-delivery-method-back');

	  EL_switchPayment &&
		EL_switchPayment.addEventListener('click', () => {
		  EL_payDeliveryBlock.style.display = 'none';
		  EL_payBlock.style.display = 'block';
		});

	  EL_switchDelivery &&
		EL_switchDelivery.addEventListener('click', () => {
		  EL_payDeliveryBlock.style.display = 'none';
		  EL_deliveryBlock.style.display = 'block';
		});

	  EL_switchPaymentBack &&
		EL_switchPaymentBack.addEventListener('click', () => {
		  EL_payDeliveryBlock.style.display = 'block';
		  EL_payBlock.style.display = 'none';
		});

	  EL_switchDeliveryBack &&
		EL_switchDeliveryBack.addEventListener('click', () => {
		  EL_payDeliveryBlock.style.display = 'block';
		  EL_deliveryBlock.style.display = 'none';
		});
	});
  }
};*/

/* проверка: находится ли элемент в зоне видимости окна браузера */
function isVisible(target) {
	// Все позиции элемента
	const targetPosition = {
		top: window.pageYOffset + target.getBoundingClientRect().top,
		left: window.pageXOffset + target.getBoundingClientRect().left,
		right: window.pageXOffset + target.getBoundingClientRect().right,
		bottom: window.pageYOffset + target.getBoundingClientRect().bottom,
	},
		// Получаем позиции окна
		windowPosition = {
			top: window.pageYOffset,
			left: window.pageXOffset,
			right: window.pageXOffset + document.documentElement.clientWidth,
			bottom: window.pageYOffset + document.documentElement.clientHeight,
		}

	if (
		targetPosition.bottom > windowPosition.top && // Если позиция нижней части элемента больше позиции верхней чайти окна, то элемент виден сверху
		targetPosition.top < windowPosition.bottom && // Если позиция верхней части элемента меньше позиции нижней чайти окна, то элемент виден снизу
		targetPosition.right > windowPosition.left && // Если позиция правой стороны элемента больше позиции левой части окна, то элемент виден слева
		targetPosition.left < windowPosition.right
	) {
		// Если позиция левой стороны элемента меньше позиции правой чайти окна, то элемент виден справа
		// Если элемент полностью видно, то запускаем следующий код
		return true
	} else {
		// Если элемент не видно, то запускаем этот код
		return false
	}
}

function fixingSummaryBlock(fixedSummary, defaultSummary) {
	if (window.innerWidth <= 992) {
		if (isVisible(defaultSummary)) {
			fixedSummary.classList.remove('active')
		} else {
			fixedSummary.classList.add('active')
		}
	}
}

function setActiveCircle(currents) {
	document.querySelectorAll('.circle--active[data-task]').forEach((item) => {
		item.classList.remove('circle--active')
	})
	currents.forEach((item) => {
		item.classList.add('circle--active')
	})
}

function testActions() {
	/* тесты */
	const testButtons = document.querySelectorAll('[data-task]')

	const showTasksBtn = document.querySelector('.j-show-tasks'),
		hideTasksBtn = document.querySelector('.j-hide-tasks'),
		tasksBlock = document.querySelector('.j-tasks-body')

	const currentTask = document.querySelector(".test-play__swiper .parts-count")

	const testPlaySwiper = new Swiper('.test-play__swiper', {
		allowTouchMove: false,
		autoHeight: true,
		watchSlidesProgress: true,
		pagination: {
			el: '.swiper-pagination',
			type: 'fraction',
		},
		navigation: {
			nextEl: '.swiper-button-next',
			prevEl: '.swiper-button-prev',
		},
		on: {
			slideChange: function (swiper) {
				setActiveCircle(document.querySelectorAll(`[data-task="${swiper.activeIndex + 1}"]`))
				fillCurrentText(swiper.activeIndex)
			},
			init: function (swiper) {
				fillCurrentText(swiper.activeIndex)
			}
		},
	})

	testButtons.forEach((btn) => {
		btn.addEventListener('click', () => {
			const task = +btn.dataset.task
			testPlaySwiper.slideTo(task - 1)
			setActiveCircle(document.querySelectorAll(`[data-task="${task}"]`))
			if (tasksBlock.classList.contains('opened')) {
				tasksBlock.classList.remove('opened')
				document.body.classList.remove('locked')
			}
		})
	})

	if (showTasksBtn) {
		showTasksBtn.addEventListener('click', function () {
			tasksBlock.classList.add('opened')
			document.body.classList.add('locked')
		})
	}
	if (hideTasksBtn) {
		hideTasksBtn.addEventListener('click', function () {
			tasksBlock.classList.remove('opened')
			document.body.classList.remove('locked')
		})
	}

	function fillCurrentText(index) {
		let current = document.querySelector(`[data-task="${index + 1}"]`)
		//let current = document.querySelector('.circle--active');
		let number = current.innerText
		let part = current.closest(".parts__item").querySelector(".parts__title").innerText

		currentTask.innerHTML = `${part} / ${number}`
	}
}

function initPopup() {
	document.addEventListener('click', (event) => {
		const target = event.target

		/* открыть попап */
		if (target.classList.contains('j-popup')) {
			event.preventDefault()
			openPopup(target)
		}

		/* закрыть попап */
		if (target.classList.contains('popup__bg') || target.classList.contains('j-popup-close')) {
			closePopup()
		}
	})
}

function openPopup(target) {
	/* закроем открытый попап, если он есть */
	const openedPopup = document.querySelector('.popup.opened')
	if (openedPopup) {
		openedPopup.classList.remove('opened')
	}
	const data = target.dataset
	const popupId = data.click
	if (popupId) {
		const popup = document.querySelector(`[data-body="${popupId}"]`)
		if (data.good_id) {
			if (popup.querySelector('[name="good_id"]')) {
				popup.querySelector('[name="good_id"]').value = data.good_id
			} else {
				popup.insertAdjacentHTML('afterbegin', `<input type="hidden" name="good_id" value="${data.good_id}">`)
			}
		}
		popup.classList.add('opened')
		document.querySelector('.popup__bg').removeAttribute('hidden')
		document.body.classList.add('locked')
	}
}

function closePopup() {
	const openedPopup = document.querySelector('.popup.opened')
	if (openedPopup && !$('.popup__bg').hasClass('not_close')) {
		openedPopup.classList.remove('opened')
		document.querySelector('.popup__bg').setAttribute('hidden', '')
		document.body.classList.remove('locked')
	}
}

function searchActions() {
	const searchForm = document.querySelector('#search-form'),
		searchInput = document.querySelector('#search-input'),
		searchOpen = document.querySelector('.j-search-open'),
		searchClose = document.querySelector('.j-search-back'),
		clearButtons = document.querySelectorAll(".j-search-clear")

	searchInput.addEventListener('input', function () {
		if (searchInput.value.length > 0) {
			searchForm.classList.add('filled')
		} else {
			searchForm.classList.remove('filled')
		}
	})

	clearButtons.forEach(clear => {
		clear.addEventListener("click", () => {
			const currentForm = clear.closest(".j-search-form")
			currentForm.classList.remove('filled')
			currentForm.querySelector(".j-search-input").value = ""
		})
	})

	searchOpen.addEventListener('click', () => {
		searchForm.classList.add('opened')
		document.body.classList.add('locked')
	})

	searchClose.addEventListener('click', () => {
		searchForm.classList.remove('opened')
		document.body.classList.remove('locked')
	})

	document.addEventListener('click', function (event) {
		const target = event.target
		const searchBody = document.querySelector('.quickSearch')
		if (window.innerWidth > 992 && searchBody) {
			if (
				window.getComputedStyle(searchBody).display !== 'none' &&
				!target.closest('.quickSearch') &&
				!target.closest('#search-form')
			) {
				searchBody.style.display = 'none'
			}
		}
	})
}

// const handlerSearchInput = () => {
// 	const input = document.querySelector('.js-search-input');
// 	const button = document.querySelector('.js-search-button');

// 	if (input && button) {
// 		input.addEventListener('input', (event) => {
// 			if (event.target.value !== '') {
// 				button.removeAttribute('disabled');
// 			} else {
// 				button.setAttribute('disabled', 'disabled');
// 			}
// 		});
// 	}
// };

const handlerTestSelect = () => {
	const select = document.querySelector('.js-custom-select')
	const button = document.querySelector('.js-search-button')

	if (select && button) {
		select.addEventListener('change', (event) => {
			if (event.target.value !== '') {
				button.removeAttribute('disabled')
			} else {
				button.setAttribute('disabled', 'disabled')
			}
		})
	}
}


const alphabetScroll = () => {
	document.querySelectorAll('.alphabet a[href^="#"]').forEach((anchor) => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault()
			if (document.querySelector(this.getAttribute('href'))) {
				document.querySelector(this.getAttribute('href')).scrollIntoView({
					behavior: 'smooth',
					block: 'start',
				})
			} else {
				return
			}
		})
	})
}

function inputEye() {
	document.addEventListener("click", function (event) {
		const target = event.target

		if (target.classList.contains("j-eye")) {
			const input = target.closest(".base-form__col").querySelector("input")
			if (target.classList.contains("opened")) {
				target.classList.remove("opened")
				input.setAttribute("type", "password")
			} else {
				target.classList.add("opened")
				input.setAttribute("type", "text")
			}
		}
	})
}

function initMask() {
	const phone = document.getElementById('ORDER_PROP_3')
	const splitNameForm = document.querySelector('.orderBlock-personal[data-checkout-contacts]')

	Inputmask({
		mask: "+375 (99) 999-99-99",
		placeholder: "_",
		showMaskOnHover: false,
		positionCaretOnClick: "lvp",
		positionCaretOnTab: false
	}).mask('.j-phone-mask')

	if (splitNameForm && window.CheckoutContacts) {
		window.CheckoutContacts.init()
		return
	}

	Inputmask('email').mask('.j-email-mask')
	const name = document.getElementById('ORDER_PROP_2')
	const orderBlockPersonal = document.querySelector('.orderBlock-personal')

	if (phone !== null && name !== null) {

		const validateForm = () => {
			const phoneValue = phone.value;
			const nameValue = name.value;
			const phoneWrap = phone.closest('.filed-text__wrap') || phone.closest('.form-row__col');
			const nameWrap = name.closest('.filed-text__wrap') || name.closest('.form-row__col');

			const cleanNumbers = phone.inputmask ? phone.inputmask.unmaskedvalue() : phoneValue.replace(/\D/g, '');
			const isPhoneComplete = cleanNumbers.length === 9;

			const nameTrimmed = nameValue.trim();
			const nameWordsCount = nameTrimmed.split(/\s+/).filter(Boolean).length;
			const isNameValid = nameWordsCount === 3;

			/* Step completeness only — do not paint phone .error while typing the name */
			if (typeof setCheckoutFieldSuccessState === 'function') {
				setCheckoutFieldSuccessState(phoneWrap, isPhoneComplete);
				setCheckoutFieldSuccessState(nameWrap, isNameValid);
			} else {
				phoneWrap.classList.toggle('success', isPhoneComplete);
				nameWrap.classList.toggle('success', isNameValid);
			}

			if (isPhoneComplete) {
				if (typeof setCheckoutFieldErrorState === 'function') {
					setCheckoutFieldErrorState(phoneWrap, false);
				} else {
					phoneWrap.classList.remove('error');
				}
			}

			if (isPhoneComplete && isNameValid) {
				orderBlockPersonal.classList.add('active');
				$('.steps .circle').eq(1).addClass('valid');
				openNextStep();
			} else {
				orderBlockPersonal.classList.remove('active');
				$('.steps .circle').eq(1).removeClass('valid');
			}
		}

		phone.addEventListener('focus', () => {
			const cleanNumbers = phone.inputmask ? phone.inputmask.unmaskedvalue() : phone.value.replace(/\D/g, '');

			if (cleanNumbers.length <= 3) {

				if (phone.inputmask) {
					phone.inputmask.setValue("+375");
				} else {
					phone.value = "+375 (__) ___-__-__";
				}

				setTimeout(() => {
					phone.setSelectionRange(6, 6);
				}, 15);
			}
		})

		phone.addEventListener('input', validateForm)
		name.addEventListener('input', validateForm)

		name.addEventListener('blur', () => {
			const nameWrap = name.closest('.filed-text__wrap') || name.closest('.form-row__col');
			const nameTrimmed = name.value.trim();
			const isNameValid = nameTrimmed.split(/\s+/).filter(Boolean).length === 3;

			if (nameTrimmed === '') {
				if (typeof setCheckoutFieldErrorState === 'function') {
					setCheckoutFieldErrorState(nameWrap, false);
				}
				if (typeof setCheckoutFieldSuccessState === 'function') {
					setCheckoutFieldSuccessState(nameWrap, false);
				}
				return;
			}

			if (typeof setCheckoutFieldErrorState === 'function') {
				setCheckoutFieldErrorState(nameWrap, !isNameValid);
			}
			if (typeof setCheckoutFieldSuccessState === 'function') {
				setCheckoutFieldSuccessState(nameWrap, isNameValid);
			}
		});

		phone.addEventListener('blur', () => {
			const phoneWrap = phone.closest('.filed-text__wrap') || phone.closest('.form-row__col');
			const cleanNumbers = phone.inputmask ? phone.inputmask.unmaskedvalue() : phone.value.replace(/\D/g, '');

			if (cleanNumbers.length <= 3) {
				phone.value = '';
				if (typeof setCheckoutFieldErrorState === 'function') {
					setCheckoutFieldErrorState(phoneWrap, false);
				}
				if (typeof setCheckoutFieldSuccessState === 'function') {
					setCheckoutFieldSuccessState(phoneWrap, false);
				} else {
					phoneWrap.classList.remove('success');
				}
				return;
			}

			const isPhoneComplete = cleanNumbers.length === 9;
			if (typeof setCheckoutFieldErrorState === 'function') {
				setCheckoutFieldErrorState(phoneWrap, !isPhoneComplete);
			}
			if (typeof setCheckoutFieldSuccessState === 'function') {
				setCheckoutFieldSuccessState(phoneWrap, isPhoneComplete);
			}
		});
	}
}

function initPasswordValidation() {
	const password = document.querySelector(".j-password"),
		repeatedPassword = document.querySelector(".j-password-repeated")

	if (repeatedPassword) {
		repeatedPassword.addEventListener("focus", function (event) {
			clearError(password)
			clearError(repeatedPassword)
		})

		repeatedPassword.addEventListener("blur", function (event) {
			validatePassword(password, repeatedPassword)
		})

		password.addEventListener("focus", function (event) {
			clearError(password)
			clearError(repeatedPassword)
		})

		password.addEventListener("blur", function (event) {
			validatePassword(password, repeatedPassword)
		})
	}
}

function validatePassword(input, repeatedInput) {
	if (input.value !== repeatedInput.value && repeatedInput.value.length > 0) {
		setError(repeatedInput, "Пароли не совпадают")
		setError(input, "Пароли не совпадают")
	} else {
		clearError(repeatedInput)
	}
}

function setError(input, errorText) {
	const error = input.closest(".base-form__col").querySelector(".j-error")
	error.innerHTML = errorText
	input.classList.add("error")
}

function clearError(input) {
	const error = input.closest(".base-form__col").querySelector(".j-error")
	error.innerHTML = ""
	input.classList.remove("error")
}

function initFaqAccordion(root) {
	var context = root || document;
	var faqItems = context.querySelectorAll('.faq-item');

	faqItems.forEach(function (item) {
		if (item.dataset.faqInited === '1') {
			return;
		}

		var question = item.querySelector('.faq-question');
		var answer = item.querySelector('.faq-answer');
		if (!question || !answer) {
			return;
		}

		item.dataset.faqInited = '1';

		question.addEventListener('click', function () {
			var isActive = item.classList.contains('active');
			var container = item.closest('.faq-container');
			var scopeItems = container
				? container.querySelectorAll('.faq-item')
				: faqItems;

			scopeItems.forEach(function (otherItem) {
				if (otherItem === item) {
					return;
				}
				otherItem.classList.remove('active');
				var otherAnswer = otherItem.querySelector('.faq-answer');
				if (otherAnswer) {
					otherAnswer.style.maxHeight = null;
				}
			});

			if (isActive) {
				item.classList.remove('active');
				answer.style.maxHeight = null;
			} else {
				item.classList.add('active');
				answer.style.maxHeight = answer.scrollHeight + 'px';
			}

			var sharedPopup = document.getElementById(VIDEO_POPUP_SHARED_ID);
			if (sharedPopup && sharedPopup.style.display !== 'none') {
				setTimeout(function () {
					fitVideoPopupLayout(sharedPopup);
				}, 310);
			}
		});
	});
}

function initContentClip(elementId) {
	const maxHeightLimit = 120;

	const isBel = window.location.pathname.includes('/bel/');
	const textExpand = isBel ? 'Паказаць цалкам' : 'Показать полностью';
	const textCollapse = isBel ? 'Згарнуць' : 'Свернуть';

	$('#video-popup-shared .js-content-clip').each(function () {
		const $el = $(this);

		const oldWrapper = $el.children('._clip-wrapper');
		if (oldWrapper.length) {
			oldWrapper.contents().appendTo($el);
			oldWrapper.remove();
		}

		$el.find('.content-clip-btn').remove();

		const $wrapper = $('<div class="_clip-wrapper _is-collapsed"></div>');

		$el.contents().appendTo($wrapper);
		$el.append($wrapper);

		const fullHeight = $wrapper[0].scrollHeight;

		if (fullHeight <= maxHeightLimit) {
			$wrapper.contents().appendTo($el);
			$wrapper.remove();
			return;
		}

		$wrapper.css({
			maxHeight: maxHeightLimit + 'px',
			overflow: 'hidden'
		});

		const $btn = $(`<button class="content-clip-btn">${textExpand}</button>`);

		$el.append($btn);

		let expanded = false;

		function updateHeight() {
			if (expanded) {
				$wrapper.css('max-height', 'none');
				const h = $wrapper[0].scrollHeight;
				$wrapper.css('max-height', h + 'px');
			} else {
				$wrapper.css('max-height', maxHeightLimit + 'px');
			}
		}

		$btn.off('click').on('click', function () {
			expanded = !expanded;

			$wrapper.toggleClass('_is-collapsed', !expanded);

			updateHeight();

			$btn.text(expanded ? textCollapse : textExpand);

			var sharedPopup = document.getElementById(VIDEO_POPUP_SHARED_ID);
			if (sharedPopup && sharedPopup.style.display !== 'none') {
				fitVideoPopupLayout(sharedPopup);
			}
		});

		$(window)
			.off('resize.contentClip.' + elementId)
			.on('resize.contentClip.' + elementId, updateHeight);

		$wrapper.on('click', '.faq-question', function () {
			setTimeout(updateHeight, 310);
		});
	});
}

var VIDEO_POPUP_SHARED_ID = 'video-popup-shared';

function extractYoutubeVideoId(videoUrl) {
	if (!videoUrl) {
		return '';
	}

	var match = String(videoUrl).match(/[?&]v=([^&]+)/);
	if (match && match[1]) {
		return match[1];
	}

	match = String(videoUrl).match(/youtu\.be\/([^?&]+)/);
	if (match && match[1]) {
		return match[1];
	}

	match = String(videoUrl).match(/youtube\.com\/embed\/([^?&]+)/);
	if (match && match[1]) {
		return match[1];
	}

	return '';
}

function ensureVideoPopupInBody() {
	var popupEl = document.getElementById(VIDEO_POPUP_SHARED_ID);
	if (!popupEl) {
		return null;
	}

	if (popupEl.parentElement !== document.body) {
		document.body.append(popupEl);
	}

	return popupEl;
}

function fillVideoPopupFromCard(cardEl, popupEl) {
	if (!cardEl || !popupEl) {
		return;
	}

	var titleEl = popupEl.querySelector('.video-popup-frame__desc-title');
	var tagsWrap = popupEl.querySelector('.video-popup-frame__desc-wrap .info-card__footer-tags');
	var descContent = popupEl.querySelector('.video-popup-frame__desc-content');
	var hashtagsWrap = popupEl.querySelector('.js-video-popup-hashtags');

	if (titleEl) {
		titleEl.textContent = cardEl.querySelector('.video-item__title')?.textContent?.trim() || '';
	}

	if (tagsWrap) {
		tagsWrap.innerHTML = '';
		var cardTags = cardEl.querySelector('.video-item__text-wrap .info-card__footer-tags')
			|| cardEl.querySelector('.info-card__footer-tags');
		if (cardTags) {
			cardTags.querySelectorAll('.info-card__footer-tag').forEach(function (tag) {
				var div = document.createElement('div');
				div.className = 'info-card__footer-tag';
				div.textContent = tag.textContent.trim();
				tagsWrap.appendChild(div);
			});
		}
	}

	var detailTemplate = cardEl.querySelector('.js-video-detail-template');
	if (descContent) {
		if (detailTemplate) {
			descContent.innerHTML = detailTemplate.innerHTML;
			descContent.classList.add('js-content-clip', 'content-clip', 'text-guide');
			descContent.style.display = '';
		} else {
			descContent.innerHTML = '';
			descContent.classList.remove('js-content-clip', 'content-clip', 'text-guide');
			descContent.style.display = 'none';
		}
	}

	var hashtagsTemplate = cardEl.querySelector('.js-video-hashtags-template');
	if (hashtagsWrap) {
		if (hashtagsTemplate) {
			hashtagsWrap.innerHTML = '';
			if (hashtagsTemplate.content && hashtagsTemplate.content.childNodes.length) {
				hashtagsWrap.appendChild(hashtagsTemplate.content.cloneNode(true));
			} else {
				hashtagsWrap.innerHTML = hashtagsTemplate.innerHTML;
			}
			hashtagsWrap.style.display = '';
		} else {
			hashtagsWrap.innerHTML = '';
			hashtagsWrap.style.display = 'none';
		}
	}
}

function findVideoCardByYoutubeId(youtubeId, elementId) {
	if (elementId) {
		var cardById = document.querySelector('.video-item[data-video-id="' + elementId + '"]');
		if (cardById) {
			return cardById;
		}
	}

	if (!youtubeId) {
		return null;
	}

	var cards = document.querySelectorAll('.video-item[data-video-url]');
	for (var i = 0; i < cards.length; i++) {
		var card = cards[i];
		if (extractYoutubeVideoId(card.getAttribute('data-video-url')) === youtubeId) {
			return card;
		}
	}

	return null;
}

var VIDEO_POPUP_VIEWPORT_RATIO = 0.92;
var VIDEO_POPUP_META_RESERVE_MIN = 120;

function resetVideoPopupLayout(popupEl) {
	if (!popupEl) {
		return;
	}
	var wrap = popupEl.querySelector('.video-popup-frame-wrap');
	var frame = popupEl.querySelector('iframe.video-popup-frame');
	var meta = popupEl.querySelector('.video-popup-frame__desc-wrap');
	var content = popupEl.querySelector('.video-popup-content');
	if (content) {
		content.style.maxHeight = '';
		content.style.top = '';
		content.style.bottom = '';
		content.style.transform = '';
	}
	if (wrap) {
		wrap.style.maxHeight = '';
		wrap.style.height = '';
		wrap.style.overflow = '';
		wrap.style.overflowY = '';
	}
	if (frame) {
		frame.style.maxHeight = '';
		frame.style.height = '';
		frame.style.minHeight = '';
	}
	if (meta) {
		meta.classList.remove('video-popup-frame__desc-wrap--scrollable');
		meta.style.maxHeight = '';
		meta.style.overflowY = '';
	}
}

function fitVideoPopupMobileLayout(popupEl) {
	if (!popupEl || window.innerWidth >= 1024) {
		return;
	}

	var content = popupEl.querySelector('.video-popup-content');
	var wrap = popupEl.querySelector('.video-popup-frame-wrap');
	var frame = popupEl.querySelector('iframe.video-popup-frame');
	var meta = popupEl.querySelector('.video-popup-frame__desc-wrap');

	if (content) {
		content.style.top = '';
		content.style.bottom = '';
		content.style.transform = '';
		content.style.maxHeight = '';
		content.style.width = '';
		content.style.maxWidth = '';
	}
	if (wrap) {
		wrap.style.height = '';
		wrap.style.maxHeight = '';
		wrap.style.overflow = '';
		wrap.style.overflowY = '';
		wrap.style.width = '';
		wrap.style.maxWidth = '';
	}
	if (frame) {
		frame.style.width = '';
		frame.style.maxWidth = '';
		frame.style.maxHeight = '';
		frame.style.minHeight = '';
		frame.style.height = '';
	}
	if (meta) {
		meta.classList.remove('video-popup-frame__desc-wrap--scrollable');
		meta.style.maxHeight = '';
		meta.style.overflowY = '';
	}
}

function showVideoPopupElement(popupEl) {
	if (!popupEl) {
		return;
	}
	popupEl.hidden = false;
	popupEl.style.display = 'flex';
}

function fitVideoPopupLayout(popupEl) {
	if (!popupEl) {
		return;
	}
	if (window.innerWidth >= 1024) {
		fitVideoPopupDesktopLayout(popupEl);
		return;
	}
	fitVideoPopupMobileLayout(popupEl);
}

function fitVideoPopupDesktopLayout(popupEl) {
	if (!popupEl || window.innerWidth < 1024) {
		return;
	}

	var wrap = popupEl.querySelector('.video-popup-frame-wrap');
	var frame = popupEl.querySelector('iframe.video-popup-frame');
	var meta = popupEl.querySelector('.video-popup-frame__desc-wrap');
	if (!wrap || !frame || !meta) {
		return;
	}

	var maxCardHeight = Math.round(window.innerHeight * VIDEO_POPUP_VIEWPORT_RATIO);

	meta.classList.remove('video-popup-frame__desc-wrap--scrollable');
	meta.style.maxHeight = '';
	meta.style.overflowY = '';

	wrap.style.height = 'auto';
	wrap.style.maxHeight = maxCardHeight + 'px';
	wrap.style.overflowY = 'auto';
	wrap.style.overflowX = 'hidden';

	frame.style.flexShrink = '0';
	frame.style.width = '100%';
	frame.style.minHeight = '0';
	frame.style.maxHeight = 'none';

	function applyFrameHeight() {
		var frameWidth = frame.offsetWidth || wrap.clientWidth;
		if (frameWidth <= 0) {
			return;
		}
		var idealHeight = Math.round(frameWidth * 9 / 16);
		frame.style.height = idealHeight + 'px';
	}

	requestAnimationFrame(function () {
		requestAnimationFrame(applyFrameHeight);
	});
}

function openPopupVideo(videoUrl, elementId, buttonEl) {
	var isSelectOpen = document.querySelector('.js-multiselect-container.is-open')
		&& document.querySelector('._filter__content:not(.hidden-sm)')
		&& document.querySelector('._filter__content:not(.hidden-sm)').style.display === 'block';

	if (isSelectOpen) {
		return;
	}

	var youtubeId = extractYoutubeVideoId(videoUrl);
	if (!youtubeId && typeof elementId === 'string') {
		youtubeId = elementId;
	}

	if (!youtubeId && buttonEl) {
		var cardForUrl = (buttonEl.closest && buttonEl.closest('.video-item')) || buttonEl;
		var dataVideoUrl = cardForUrl.getAttribute && cardForUrl.getAttribute('data-video-url');
		if (dataVideoUrl) {
			youtubeId = extractYoutubeVideoId(dataVideoUrl);
		}
	}

	var popupEl = ensureVideoPopupInBody();
	if (!popupEl || !youtubeId) {
		return;
	}

	resetVideoPopupLayout(popupEl);

	var cardEl = (buttonEl && buttonEl.closest)
		? buttonEl.closest('.video-item')
		: findVideoCardByYoutubeId(youtubeId, elementId);

	fillVideoPopupFromCard(cardEl, popupEl);

	document.documentElement.style.scrollbarGutter = 'auto';
	document.body.classList.add('locked');
	showVideoPopupElement(popupEl);

	var iframe = popupEl.querySelector('iframe.video-popup-frame');
	if (iframe) {
		iframe.src = 'https://www.youtube.com/embed/' + youtubeId;
		iframe.addEventListener('load', function onVideoPopupFrameLoad() {
			iframe.removeEventListener('load', onVideoPopupFrameLoad);
			fitVideoPopupLayout(popupEl);
		});
	}

	var newUrl = window.location.origin + window.location.pathname + '?v=' + youtubeId;
	history.pushState({video: youtubeId}, '', newUrl);

	initContentClip(elementId || youtubeId);
	initFaqAccordion(popupEl);
	fitVideoPopupLayout(popupEl);
	requestAnimationFrame(function () {
		fitVideoPopupLayout(popupEl);
	});
}

function closePopupVideo(closeButton) {
	var popup = closeButton
		? closeButton.closest('.video-popup')
		: document.getElementById(VIDEO_POPUP_SHARED_ID);

	if (popup) {
		resetVideoPopupLayout(popup);
		popup.style.display = 'none';
		popup.hidden = true;
		var iframe = popup.querySelector('iframe.video-popup-frame');
		if (iframe) {
			iframe.src = '';
		}
	}

	document.documentElement.style.scrollbarGutter = 'stable';
	document.body.classList.remove('locked');
	history.replaceState({}, '', window.location.origin + window.location.pathname);
}

if (document.querySelector('.video-item')) {
	var urlParams = new URLSearchParams(window.location.search);
	var videoElUrl = urlParams.get('v');
	if (window.location.pathname.includes('/videouroki/') && videoElUrl) {
		var deepLinkCard = findVideoCardByYoutubeId(videoElUrl);
		var deepLinkUrl = deepLinkCard
			? deepLinkCard.getAttribute('data-video-url')
			: ('https://www.youtube.com/watch?v=' + videoElUrl);
		var deepLinkId = deepLinkCard
			? parseInt(deepLinkCard.getAttribute('data-video-id'), 10)
			: videoElUrl;
		openPopupVideo(deepLinkUrl, deepLinkId, deepLinkCard);
	}
}

document.addEventListener('DOMContentLoaded', () => {
	/** RUN */
	accordeonFilter()
	accordeonFooter()
	// accordeonPromocode();
	counter()
	cookies()
	filterFormHandler()
	showCatalog()
	showFilter()
	showMobileSort()
	closeFilter()
	closeMobileSort()
	orderActions();
	initFilterMobileException();
	/*range();*/

	/*myOrderSwitcher();*/

	//handlerSearchInput();
	handlerTestSelect()


	document.addEventListener('selectstart', (e) => {
		if (e.target && typeof e.target.closest === 'function' && e.target.closest('#map-popup')) {
			return;
		}
		e.stopPropagation();
	}, true);
	document.addEventListener('mousedown', (e) => {
		// Не глушим capture: иначе Yandex Maps не получает mousedown и карту нельзя двигать.
		if (e.target && typeof e.target.closest === 'function' && e.target.closest('#map-popup, .accordion_map')) {
			return;
		}
		e.stopPropagation();
	}, true);

	document.querySelectorAll('.swiper-button').forEach(item => {
		item.addEventListener('mousedown', (e) => e.stopPropagation(), true);
	})

	window.addEventListener('selectstart', (e) => e.stopPropagation(), true);

	if (document.documentElement.clientWidth <= 576) {
		// changeButtonsBlockPosition();
		hideBreadcrumbsElements()
	}

	if (document.documentElement.clientWidth <= 1024) {
		changeHeaderPosition()
	}

	$(document).on('click', '.info-card__footer-tag', function (e) {
		e.stopPropagation();
	});

	$(document).on('click', '.info-card__footer-date', function (e) {
		e.stopPropagation();
	});

	// custom select

	// Init custom select (https://github.com/custom-select/custom-select)
	// customSelect('.js-custom-select');

	const htmlSelects = document.querySelectorAll('.js-custom-select');
	const customSelectInstances = [];

	htmlSelects.forEach((selectElement) => {
		const result = customSelect(selectElement);

		if (result && result[0]) {
			customSelectInstances.push(result[0]);
		}
	});

	if (customSelectInstances.length > 0) {


		customSelectInstances.forEach((instance) => {
			if (instance && instance.select) {
				const inxDisabled = [];

				instance.select.querySelectorAll("option").forEach((option, i) => {
					if (option.hasAttribute("disabled")) {
						inxDisabled.push(+i);
					}
				});

				function disableOptions() {
					const customOptions = instance.panel.querySelectorAll(
						`.${instance.pluginOptions.optionClass}`
					);

					customOptions.forEach((el, i) => {
						const classPlugin = instance.pluginOptions;

						if (inxDisabled.includes(+i)) {
							el.classList.add(classPlugin.isDisabledClass);
							el.classList.remove(classPlugin.isSelectedClass);
						}

						if (+i === 0) {
							el.classList.add("is-default");
						}
					});
				}

				instance.container.addEventListener(
					"custom-select:open",
					disableOptions
				);

				instance.select.addEventListener("custom-select:change", () => {
				});

				if (instance.panel) {
					instance.panel.addEventListener('click', (e) => {
						const customOption = e.target.closest(`.${instance.pluginOptions.optionClass}`);
						if (!customOption) return;

						setTimeout(() => {
							const selectedOption = instance.select.options[instance.select.selectedIndex];
							if (!selectedOption) return;

							const selectedText = selectedOption.text;
							const $wrap = $(instance.select).closest('.custom-select__wrap');
							const $label = $wrap.find('.custom-select__label');

							$label.text(selectedText);
							$label.addClass('is-select');

							const $filterWrapper = $(instance.select).closest('.smart-filter-select-wrapper');
							const controlName = selectedOption.getAttribute('data-name') || selectedOption.value;

							if ($filterWrapper.length && controlName) {
								const targetInput = $filterWrapper.find(`input[name="${controlName}"]`)[0];

								if (targetInput) {

									$filterWrapper.find('input[type="checkbox"]').each(function() {
										if (this !== targetInput && this.checked) {
											this.checked = false;
											if (typeof smartFilter !== 'undefined' && typeof smartFilter.click === 'function') {
												smartFilter.click(this);
											}
										}
									});

									targetInput.checked = true;

									if (typeof smartFilter !== 'undefined' && typeof smartFilter.click === 'function') {
										smartFilter.click(targetInput);
									} else {
										targetInput.dispatchEvent(new Event('change', { bubbles: true }));
										targetInput.click();
									}
								}
							}
						}, 50);
					});
				}

				instance.select.addEventListener(
					"change",
					(e) => {
						const selectedText = e.target.options[e.target.selectedIndex].text;

						const $wrap = $(e.target).closest('.custom-select__wrap');
						const $label = $wrap.find('.custom-select__label');
						const $placeholder = $wrap.find('.js-ms-preview').attr('date-prev');
						const isClass = $wrap.find(`.js-ms-option`);

						$label.text(selectedText + $placeholder);
						$label.addClass('is-select');

					}
				);
			}
		});

		console.log('', customSelectInstances)

		$('#form-apply').on('reset', function () {
			customSelectInstances.forEach(instance => {
				instance.value = 'none';

				const $label = $(instance.select).closest('.custom-select__wrap').find('.custom-select__label');
				$label.text("");
				$label.removeClass('is-filled');
			});
		});
	}

	function initializeSimpleBar() {
		const panels = document.querySelectorAll('.custom-select-panel');
		panels.forEach(el => {
			if (!el.classList.contains('simplebar-initialized') && typeof SimpleBar !== 'undefined') {
				new SimpleBar(el);
				el.classList.add('simplebar-initialized');
			}
		});
	}

	const checkForPanels = setInterval(() => {
		const panels = document.querySelectorAll('.custom-select-panel');
		if (panels.length > 0) {
			initializeSimpleBar();
			clearInterval(checkForPanels);
		}
	}, 500);

	const fixedSummary = document.querySelector('.basket__fixedsum')
	const defaultSummary = document.querySelector('.aside__block-sum')
	const myOrderFixedSummary = document.querySelector('.aside__prices-fixed')

	if (fixedSummary || myOrderFixedSummary) {
		window.addEventListener('scroll', () => {
			if (fixedSummary) {
				fixingSummaryBlock(fixedSummary, defaultSummary)
			}
			if (myOrderFixedSummary) {
				fixingSummaryBlock(myOrderFixedSummary, defaultSummary)
			}
		})
	}

	if (window.location.pathname !== '/' && typeof window.JCSmartFilter === 'function' && window.JCSmartFilter.prototype) {
		const originalPostHandler = window.JCSmartFilter.prototype.postHandler;

		window.JCSmartFilter.prototype.postHandler = function (result, fromCache) {
			if (typeof originalPostHandler === 'function') {
				originalPostHandler.apply(this, arguments);
			}

			// Редирект на корень видеоуроков — только на страницах /videouroki/,
			// иначе каталог и другие smart.filter тоже уезжают туда.
			const isVideourokiPage = window.location.pathname.includes('/videouroki/');
			if (!isVideourokiPage || !this.ajaxURL) {
				this.lastClickedDataName = null;
				return;
			}

			const isUrlCleared = this.ajaxURL.includes('filter/clear/apply/');

			const totalActiveCount = $('.video-filter .js-multiselect-container .js-ms-option.is-active').length;

			let isGroupCleared = false;
			const checkedGroupClass = this.lastClickedDataName;

			if (checkedGroupClass) {
				const sameGroupActiveCount = $(`.video-filter .js-multiselect-container .js-ms-option.is-active[data-name="${checkedGroupClass}"]`).length;

				if (sameGroupActiveCount === 0) {
					isGroupCleared = true;
				}
			}

			if (isUrlCleared || totalActiveCount === 0 || isGroupCleared) {
				const isBel = window.location.pathname.includes('/bel/');
				window.location.href = isBel ? '/bel/videouroki/' : '/videouroki/';
			}

			this.lastClickedDataName = null;
		};
	}

	function updatePreview($container, isClass = false) {
		var $preview = $container.find('.js-ms-preview');
		var selectedNames = [];

		$container.find('.js-ms-option.is-active').each(function () {
			var name = $(this).attr('data-name');
			if (name) {
				selectedNames.push(name);
			}
		});

		if (selectedNames.length > 0) {
			var appendClassSuffix = isClass || selectedNames.some(function (item) {
				return item !== '' && String(+item) === String(item);
			});
			var suffix = appendClassSuffix ? (' ' + ($preview.attr('data-prev') || '')) : '';
			$preview.text(selectedNames.join(', ') + suffix).addClass('is-select');
		} else {
			$preview.removeClass('is-select');
			$preview.text($preview.attr('data-prev'));
		}
	}

	function updateMobileFilterSelectedSummary() {
		var $summary = $('.js-video-filter-selected');
		var $list = $summary.find('.js-video-filter-selected-list');
		if (!$summary.length || !$list.length) return;

		var labels = [];
		var seen = {};

		['CLASS', 'SUBJECT', 'LANGUAGE', 'THEME'].forEach(function (code) {
			$('.video-filter .js-multiselect-container[data-filter-code="' + code + '"]').each(function () {
				var $container = $(this);
				var prev = ($container.find('.js-ms-preview').attr('data-prev') || '').trim();
				var isClassField = code === 'CLASS' || /класс|клас/i.test(prev);

				$container.find('.js-ms-option.is-active').each(function () {
					var text = ($(this).find('._checkbox-text').text() || $(this).attr('data-name') || '').trim();
					if (!text) return;

					var label = text;
					if (isClassField) {
						if (prev && !new RegExp(prev.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(text)) {
							label = text + ' ' + prev;
						}
					}

					if (!seen[label]) {
						seen[label] = true;
						labels.push(label);
					}
				});
			});
		});

		if (labels.length) {
			$list.text(labels.join(', '));
			$summary.removeClass('is-empty').removeAttr('hidden');
		} else {
			$list.text('');
			$summary.addClass('is-empty').attr('hidden', 'hidden');
		}
	}

	function syncMultiselectPreviews() {
		$('.video-filter .js-multiselect-container').each(function () {
			var $container = $(this);
			var hasNumericOption = $container.find('.js-ms-option').toArray().some(function (el) {
				var name = el.getAttribute('data-name');
				return name && String(+name) === name;
			});
			updatePreview($container, hasNumericOption);
		});
		updateMobileFilterSelectedSummary();
	}

	// SEF-фильтр уже с CHECKED/is-active в HTML — превью должно отразить выбор после загрузки
	if ($('.video-filter').length) {
		syncMultiselectPreviews();
	}

	$(document).on('click', '.video-filter .custom-select__icon', function (e) {
		e.stopPropagation();
		var $container = $(this).siblings('.js-multiselect-container');

		window.innerWidth > 769 ? $('.video-filter .js-multiselect-container').not($container).removeClass('is-open') : null;
		$container.toggleClass('is-open');
	});

	$(document).on('click', '.video-filter .js-ms-preview', function (e) {
		e.stopPropagation();
		var $container = $(this).closest('.js-multiselect-container');

		window.innerWidth > 769 ? $('.video-filter .js-multiselect-container').not($container).removeClass('is-open') : null;
		$container.toggleClass('is-open');
	});

	$(document).on('click', '.video-filter .js-ms-option', function (e) {
		if ($(e.target).is('input[type="checkbox"]')) return;

		var $option = $(this);
		var $container = $option.closest('.js-multiselect-container');
		var $checkbox = $option.find('input[type="checkbox"]');
		var targetInput = $checkbox[0];

		var currentDataName = $option.attr('data-name') || $option.closest('.js-ms-option').attr('data-name');

		if (!targetInput) return;

		var isDisabling = $option.hasClass('is-open') || $option.hasClass('is-active');

		if (isDisabling && currentDataName) {

			var $sameGroupOptions = $(`.video-filter .js-ms-option[data-name="${currentDataName}"]`);

			$sameGroupOptions.each(function() {
				var $el = $(this);
				var $cb = $el.find('input[type="checkbox"]');

				$el.removeClass('is-active');

				if ($cb[0]) {
					$cb[0].checked = false;
				}
			});

			if (typeof smartFilter !== 'undefined' && typeof smartFilter.click === 'function') {
				smartFilter.click(targetInput);
			} else {
				targetInput.dispatchEvent(new Event('change', { bubbles: true }));
			}

		} else {
			$option.addClass('is-active');
			targetInput.checked = true;

			if (typeof smartFilter !== 'undefined' && typeof smartFilter.click === 'function') {
				smartFilter.click(targetInput);
			} else {
				targetInput.dispatchEvent(new Event('change', { bubbles: true }));
			}
		}

		updatePreview($container, +currentDataName);
		updateMobileFilterSelectedSummary();

		setTimeout(() => {
			if (window.location.pathname.includes('videouroki/filter/clear/apply/')) window.location.reload();
		}, 500);
	});

	$(document).on('click', function (e) {
		if (!$(e.target).closest('.video-filter .js-multiselect-container').length && window.innerWidth > 960) {
			$('.video-filter .js-multiselect-container').removeClass('is-open');
		}
	});

	testActions()

	initPopup()

	searchActions()
	alphabetScroll()

	inputEye()
	initPasswordValidation()
	initMask()
})



$(document).on('click', '.card__btns .add-to-card-btn', function () {
	let product_id = $(this).attr('data-id')
	let quantity = $(this).attr('data-quantity')

	$(this).addClass('add-to-card-btn--added')
	$.ajax({
		type: "POST",
		url: "/ajax/add_to_basket.php",
		data: {
			siteId: BX.message('SITE_ID'),
			PRODUCT_ID: product_id,
			QUANTITY: quantity,
		},
		success: function (msg) {
			BX.onCustomEvent('OnBasketChange')

			if (msg !== '') {
				showLimitPopup(msg, product_id)
			} else {

				var x = document.getElementById("snackbar")

				x.className = "show"

				setTimeout(function () {
					x.className = x.className.replace("show", "")
				}, 5000)
			}
		},
	})

	return false
})

function showLimitPopup(popupBody, id = null) {
	if ($('#qty-warning-popup').length === 0) {
		let warningPopup = '<div class="qty-popup" data-body="success" id="qty-warning-popup">' +
			'<div class="popup__close">' +
			'<svg class="inform_message-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
			'                        <g clip-path="url(#clip0_641_9390)">\n' +
			'                        <circle cx="8.00016" cy="8.00004" r="6.66667" stroke="#C36411"/>\n' +
			'                            <path d="M8 4.66663V8.66663" stroke="#C36411" stroke-linecap="round"/>\n' +
			'                        <circle cx="8.00016" cy="10.6667" r="0.666667" fill="#C36411"/>\n' +
			'                        </g>\n' +
			'                        <defs>\n' +
			'                            <clipPath id="clip0_641_9390">\n' +
			'                                <rect width="16" height="16" fill="white"/>\n' +
			'                            </clipPath>\n' +
			'                        </defs>\n' +
			'                    </svg>' +
			'</div>' +
			'<div class="popup__body"></div>' +
			'</div>'

		const itemProductCounter = $(`[data-id=${id}] .quantity`)


		if (id && itemProductCounter) {
			itemProductCounter.append(warningPopup)
		}


		$('#qty-warning-popup .popup__close').click(function (e) {
			e.preventDefault()
			$('#qty-warning-popup').removeClass('opened')

			if ($('.popup.opened').length === 0) {
				$('body').removeClass('locked')
				$('.popup__bg').attr('hidden', '')
			}
		})
	}

	$('#qty-warning-popup .popup__body').html(popupBody.split('<br />').join(' '))

	const errorMessage = document.querySelector(`[data-id="${id}"] .qty-popup`);


	setTimeout(() => {
		if (errorMessage) {
			errorMessage.style.display = 'flex';

			document.addEventListener('click', (event) => {
				if (!errorMessage.contains(event.target)) {
					errorMessage.style.display = 'none';
				}
			});
		}
	})

	$('#qty-warning-popup').addClass('opened')
	$('body').addClass('locked')
	// $('.popup__bg').removeAttr('hidden')
}

$('.js-counter').on('input', function () {
	let val = parseInt($(this).val())
	let max_val = parseInt($(this).attr('max'))
	if (val > max_val) {
		$(this).val(max_val)

		let popupBody = BX.message('CATALOG_SET_MAX_QUANTITY').replace(/#LIMIT#/gi, max_val)
		showLimitPopup(popupBody)
	}
})

$('.popup.opened.order-success .popup__close').click(function (e) {
	e.preventDefault();
	$('.popup.opened.order-success').removeClass('opened');

	if ($('.popup.opened').length === 0) {
		$('body').removeClass('locked');
		$('.popup__bg').attr('hidden', '');
	}
});


$(".buy-counter .add-to-card-btn").click(function () {
	let product_id = $(this).attr('data-id')
	let quantity = $('.js_count_sender').val()

	$.ajax({
		type: "POST",
		url: "/ajax/add_to_basket.php",
		data: {
			siteId: BX.message('SITE_ID'),
			PRODUCT_ID: product_id,
			QUANTITY: quantity,
		},
		success: function (msg) {
			$('.buy-counter .add-to-card-btn').addClass('add-to-card-btn--added')
			let text_btn = (BX.message('SITE_ID') === 's1') ? 'В корзине' : 'У кошыку'
			$('.buy-counter .add-to-card-btn span').text(text_btn)
			BX.onCustomEvent('OnBasketChange')

			if (msg !== '') {
				showLimitPopup(msg)
			}
		},
	})

	return false
})


// Избранное
$(document).ready(function () {
	/* Favorites */
	$('body').on('click', '.card__footer .like-btn', function (e) {
		const favorID = $(this).attr('data-item')
		const doAction = $(this).hasClass('like-btn--added') ? 'delete' : 'add'

		addFavorite(favorID, doAction)
	})
	$('body').on('click', '._card ._card-like', function (e) {
		const favorID = $(this).attr('data-item')
		const doAction = $(this).hasClass('active') ? 'delete' : 'add'

		addFavoriteRedesign(favorID, doAction)
	})
	/* Favorites */
})
/* Избранное */
function addFavorite(id, action) {
	var param = 'id=' + id + "&action=" + action
	$.ajax({
		url: '/ajax/add_favorites.php', // URL отправки запроса
		type: "GET",
		dataType: "html",
		data: param,
		success: function (response) { // Если Данные отправлены успешно
			console.log(response)
			var result = $.parseJSON(response)
			if (result == 1) { // Если всё чётко, то выполняем действия, которые показывают, что данные отправлены
				$('.like-btn[data-item="' + id + '"]').addClass('like-btn--added')
				var wishCount = parseInt($('#wishlist').html()) + 1
				$('#wishlist').html(wishCount) // Визуально меняем количество у иконки
			}
			if (result == 2) {
				$('.like-btn[data-item="' + id + '"]').removeClass('like-btn--added')
				var wishCount = parseInt($('#wishlist').html()) - 1
				$('#wishlist').html(wishCount) // Визуально меняем количество у иконки
				location.reload()
			}

			// if (result == 'auth') {
			// 	var url = "/login/";
			// 	$(location).attr('href', url);
			// }
		},
		error: function (jqXHR, textStatus, errorThrown) { // Ошибка
			console.log('Error: ' + errorThrown)
		}
	})
}

function addFavoriteRedesign(id, action) {
	var param = 'id=' + id + "&action=" + action
	$.ajax({
		url: '/ajax/add_favorites.php',
		type: "GET",
		dataType: "html",
		data: param,
		success: function (response) {
			var result = $.parseJSON(response)
			if (result == 1) {
				$('._card-like[data-item="' + id + '"]').addClass('active')
				var wishCount = parseInt($('#wishlist').html()) + 1
				$('#wishlist').html(wishCount)
			}
			if (result == 2) {
				$('._card-like[data-item="' + id + '"]').removeClass('active')
				var wishCount = parseInt($('#wishlist').html()) - 1
				$('#wishlist').html(wishCount)
				location.reload()
			}
		},
		error: function (jqXHR, textStatus, errorThrown) { // Ошибка
			console.log('Error: ' + errorThrown)
		}
	})
}
/* Избранное */


$(document).ready(function () {
	$('.detail-page .add-favorites').on('click', function (e) {
		var favorID = $(this).attr('data-item')
		if ($(this).hasClass('active'))
			var doAction = 'delete'
		else
			var doAction = 'add'

		addFavorite_detail(favorID, doAction)
	})
})
$(document).ready(function () {
	$('.detail-page .add-favorites-new').on('click', function (e) {
		var favorID = $(this).attr('data-item')
		if ($(this).hasClass('active'))
			var doAction = 'delete'
		else
			var doAction = 'add'

		addFavorite_detailRedesign(favorID, doAction)
	})
})

function addFavorite_detail(id, action) {
	var param = 'id=' + id + "&action=" + action
	$.ajax({
		url: '/ajax/add_favorites.php',
		type: "GET",
		dataType: "html",
		data: param,
		success: function (response) {
			var result = $.parseJSON(response)
			console.log(result)
			if (result == 1) {
				$('.add-favorites[data-item="' + id + '"]').addClass('active')
				$('.add-favorites_basket[data-item="' + id + '"]').addClass('like-btn--added')
				var wishCount = parseInt($('#wishlist').html()) + 1
				$('#wishlist').html(wishCount)
			}

			if (result == 2) {
				$('.add-favorites[data-item="' + id + '"]').removeClass('active')
				$('.add-favorites_basket[data-item="' + id + '"]').removeClass('like-btn--added')
				var wishCount = parseInt($('#wishlist').html()) - 1
				$('#wishlist').html(wishCount)
			}
		},
		error: function (jqXHR, textStatus, errorThrown) {
			console.log('Error: ' + errorThrown)
		}
	})
}

function addFavorite_detailRedesign(id, action) {
	var param = 'id=' + id + "&action=" + action
	$.ajax({
		url: '/ajax/add_favorites.php',
		type: "GET",
		dataType: "html",
		data: param,
		success: function (response) {
			var result = $.parseJSON(response)
			console.log(result)
			if (result == 1) {
				$('.add-favorites-new[data-item="' + id + '"]').addClass('active')
				$('.add-favorites_basket[data-item="' + id + '"]').addClass('like-btn--added')
				var wishCount = parseInt($('#wishlist').html()) + 1
				$('#wishlist').html(wishCount)
			}

			if (result == 2) {
				$('.add-favorites-new[data-item="' + id + '"]').removeClass('active')
				$('.add-favorites_basket[data-item="' + id + '"]').removeClass('like-btn--added')
				var wishCount = parseInt($('#wishlist').html()) - 1
				$('#wishlist').html(wishCount)
			}
		},
		error: function (jqXHR, textStatus, errorThrown) {
			console.log('Error: ' + errorThrown)
		}
	})
}


// Авторизация
$('#auth_email').on('click', function () {

	var email = $("#mail").val()
	var password = $("#password").val()

	if (!$('#mail').val()) {
		$('#mail').addClass('error-login')
	}

	if (!$('#password').val()) {
		$('#password').addClass('error-login')
	}

	email = email.replace(/\s/g, '')
	$(".authorization__error").remove()

	$('#email').removeClass('modal-input-error')

	$.ajax({
		url: '/ajax/sms_sender.php',
		type: "POST",
		data: "email=" + email + "&password=" + encodeURIComponent(password) + "&siteId=" + BX.message('SITE_ID'),
		success: function (msg) {

			var response = JSON.parse(msg)

			if (response['status'] === "blocked_phone") {
				$('#succes-msg-code').addClass('error-title').html("Номер телефона заблокирован")
			} else if (response['status'] === "success") {
				const urlParams = new URLSearchParams(window.location.search)
				var tmBackUrl = urlParams.get('back_url');
				if(!tmBackUrl) {
					tmBackUrl = '/';
				}
				const backUrl = tmBackUrl;

				window.location.href = window.location.protocol + '//' + window.location.host + backUrl + "?i"
			} else if (response['status'] === "error") {

				$("#auth_form .authorization__error").remove()
				$("#auth_form").append('<div class="authorization__error">' + response['content'] + '</div>')

				if (response['type'] === 'very_fast') {

					var display2 = document.querySelector('#auth_form .time span')
					var timeLeft = parseInt(display2.innerHTML)

					// если таймер еще не был установлен
					if (timeLeft === 0) {
						display2.innerHTML = '30'
						$('#auth_form .time').show()

						var timer = setInterval(function () {
							timeLeft = parseInt(display2.innerHTML)
							if (--timeLeft >= 0) {
								display2.innerHTML = timeLeft
								$('.link').css("pointer-events", "none")
							} else {
								$('.link').css("pointer-events", "auto")
								$('#auth_form .time').hide()
								clearInterval(timer)
							}
						}, 1000)
					} else {
						// таймер был установлен ранее и значит надо заново выставить 30 сек
						display2.innerHTML = '30'
					}

				} else {
					$('#password').addClass('error-login')
				}
			}
		}
	})

	return false
})


// Забыли пароль
function getXmlHttp() {
	var xmlhttp
	try {
		xmlhttp = new ActiveXObject("Msxml2.XMLHTTP")
	} catch (e) {
		try {
			xmlhttp = new ActiveXObject("Microsoft.XMLHTTP")
		} catch (E) {
			xmlhttp = false
		}
	}
	if (!xmlhttp && typeof XMLHttpRequest != 'undefined') {
		xmlhttp = new XMLHttpRequest()
	}
	return xmlhttp
}

$('#change_phones').on('click', function () {
	$('#confirm_phones').hide()
	$('#recipients').removeAttr("disabled")
	$("#recipients").val('')
	$(".authorization__tittle").text('Вход')
	$('#auth_phones').show()
})

// Регистрация
$('#send_phone').on('click', function () {

	$('.send_phone_repeat').hide()
	$('#confirm_phones .authorization__error').remove()

	var tel = false
	let agree = $(".js-agree_register").is(":checked")
	let public_offer = $('.js-agree-public-offer_register').is(':checked')

	if (!agree) {
		$('.js-agree_register').parent().addClass('error')
	} else {
		$('.js-agree_register').parent().removeClass('error')
	}

	var recipients = document.getElementById("recipients").value
	recipients = recipients.replace(/[\s()-]/g, '')
	if (recipients.indexOf('+37525') >= 0
		|| recipients.indexOf('+37529') >= 0
		|| recipients.indexOf('+37533') >= 0
		|| recipients.indexOf('+37544') >= 0) {
		tel = true
	}

	if (!tel) {
		$('#recipients').addClass('error-login')
		$("#auth_phones .authorization__error").remove()
		$("#auth_phones").append('<div class="authorization__error">' + BX.message('AJAX_PHONE_NOT_EXIST') + '</div>')
	} else {
		$('#recipients').removeClass('error-login')
	}

	var xmlhttp = getXmlHttp()

	if (agree && tel) {

		$('#recipients').attr("disabled", true)
		$('#send_phone').css("pointer-events", "none")

		xmlhttp.open('POST', '/ajax/sms_sender.php', true)
		xmlhttp.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')

		xmlhttp.send("recipients=" + encodeURIComponent(recipients) + "&agree=1&public_offer_agree=" + public_offer + "&action=register")
		xmlhttp.onreadystatechange = function () {
			if (xmlhttp.readyState == 4) {

				if (xmlhttp.status == 200) {

					var response = JSON.parse(xmlhttp.responseText)

					if (response['status'] === 'authorized') {
						$('#error-msg').html(response['parameters'][0]['description'])
					}

					if (response['status'] === 'error') {
						$('#recipients').attr("disabled", false).addClass('error-login')
						$("#auth_phones").append('<div class="authorization__error">' + response['content'] + '</div>')
						$("#confirm_phones .authorization__error").remove()
						$("#confirm_phones").append('<div class="authorization__error">' + response['content'] + '</div>')

						if (response['type'] === 'very_fast') {

							var display2 = document.querySelector('#auth_phones .time span')
							var timeLeft = parseInt(display2.innerHTML)

							// если таймер еще не был установлен
							if (timeLeft === 0) {
								display2.innerHTML = '60'
								$('#auth_phones .time').show()

								var timer = setInterval(function () {
									timeLeft = parseInt(display2.innerHTML)
									if (--timeLeft >= 0) {
										display2.innerHTML = timeLeft
										$('.link').css("pointer-events", "none")
									} else {
										$('.link').css("pointer-events", "auto")
										$('#send_phone').css("pointer-events", "auto")
										$('#auth_form .time').hide()
										clearInterval(timer)
									}
								}, 1000)
							} else {
								// таймер был установлен ранее и значит надо заново выставить 30 сек
								display2.innerHTML = '60'
							}
						} else {
							$('#send_phone').css("pointer-events", "auto")
						}
					} else {
						$('#recipients').attr("disabled", true).removeClass('error-login')
						$('#send_phone').css("pointer-events", "none")
						$('#auth_phones').hide()
						$('#confirm_phones').show()
						$('#confirm_phones .time').show()
						var display2 = document.querySelector('#confirm_phones .time span')
						var display = document.querySelector('#confirm_phones .phone_num span')
						display.innerHTML = recipients
						display2.innerHTML = '60'

						var timeLeft = parseInt(display2.innerHTML) // оставшееся время

						var timer = setInterval(function () {
							if (--timeLeft >= 0) { // если таймер всё еще больше нуля
								display2.innerHTML = timeLeft // обновляем цифру
								$('.link').css("pointer-events", "none")
							} else {
								display2.innerHTML = '60'
								$('.link').css("pointer-events", "auto")
								$('#confirm_phones .time').hide()
								$('#confirm_phones .send_phone_repeat').show()
								clearInterval(timer)
							}
						}, 1000)
					}
				}
			}
		}
	}

	return false
})


$('#check_code').on('click', function () {
	var code = document.getElementById("enter_code").value
	var recipients = $("#recipients").val()
	$('#enter_code').removeClass('error-login')
	var page = (window.location.pathname === '/restore-password/') ? 'restore' : 'reg'
	let public_offer = $('.js-agree-public-offer_register').is(':checked')

	var display = document.querySelector('#confirm_phones .phone_num span')
	display.innerHTML = recipients

	$.ajax({
		url: '/ajax/sms_sender.php',
		type: "POST",
		data: "action=input_code&enter_code=" + code + "&recipients=" + recipients + "&page=" + page + "&public_offer=" + public_offer + "&siteId=" + BX.message('SITE_ID'),
		success: function (msg) {
			var response = JSON.parse(msg)

			$("#confirm_phones .authorization__error").remove()
			if (response['status'] === "blocked_phone") {
				$("#confirm_phones").append('<div class="authorization__error">Номер телефона заблокирован</div>')
			} else if (response['status'] === "right_code") {
				$('#phone').hide()
				const urlParams = new URLSearchParams(window.location.search)
				var tmBackUrl = urlParams.get('back_url');
				if(!tmBackUrl) {
					tmBackUrl = '/';
				}
				const backUrl = tmBackUrl;

				window.location.replace(backUrl)
			} else if (response['status'] === "error") {

				$("#confirm_phones").append('<div class="authorization__error">' + response['content'] + '</div>')

				$('#enter_code').addClass('error-login')

				if (response['type'] === 'very_fast') {

					var display2 = document.querySelector('#confirm_phones .time span')
					$('#confirm_phones .time').show()

					var timeLeft = parseInt(display2.innerHTML)

					if (timeLeft === 0) {
						display2.innerHTML = '60'
						var timer = setInterval(function () {
							timeLeft = parseInt(display2.innerHTML)
							if (--timeLeft >= 0) {
								display2.innerHTML = timeLeft
							} else {
								$('#confirm_phones .time').hide()

								clearInterval(timer)
							}
						}, 1000)
					} else {
						display2.innerHTML = '60'
					}
				}
			}
		}
	})

	return false
})

$('#send_phone_restore').on('click', function () {
	var tel = false

	var recipients = document.getElementById("recipients").value
	recipients = recipients.replace(/[\s()-]/g, '')
	if (recipients.indexOf('+37525') >= 0
		|| recipients.indexOf('+37529') >= 0
		|| recipients.indexOf('+37533') >= 0
		|| recipients.indexOf('+37544') >= 0) {
		tel = true
	}

	if (!tel) {
		$('#recipients').addClass('error-login')
		$("#auth_phones .authorization__error").remove()
		$("#auth_phones").append('<div class="authorization__error">' + BX.message('AJAX_PHONE_NOT_EXIST') + '</div>')
	} else {
		$('#recipients').removeClass('error-login')
	}

	var xmlhttp = getXmlHttp()

	if (tel) {
		$('#recipients').attr("disabled", true)
		$('#send_phone').css("pointer-events", "none")

		xmlhttp.open('POST', '/ajax/sms_sender.php', true)
		xmlhttp.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
		xmlhttp.send("recipients=" + encodeURIComponent(recipients))
		xmlhttp.onreadystatechange = function () {
			if (xmlhttp.readyState == 4) {
				if (xmlhttp.status == 200) {
					var response = JSON.parse(xmlhttp.responseText)

					if (response['status'] === 'authorized') {
						$('#error-msg').html(response['parameters'][0]['description'])
					}

					if (response['status'] === 'error') {
						$('#recipients').attr("disabled", false).addClass('error-login')
						$("#auth_phones .authorization__error").remove()
						$("#auth_phones").append('<div class="authorization__error">' + response['content'] + '</div>')
						$("#confirm_phones .authorization__error").remove()
						$("#confirm_phones").append('<div class="authorization__error">' + response['content'] + '</div>')


						if (response['type'] === 'very_fast') {
							var display2 = document.querySelector('#auth_phones .time span')

							$('#auth_phones .time').show()
							var timeLeft = parseInt(display2.innerHTML)

							if (timeLeft === 0) {
								display2.innerHTML = '60'

								var timer = setInterval(function () {
									timeLeft = parseInt(display2.innerHTML)
									if (--timeLeft >= 0) {
										display2.innerHTML = timeLeft
										$('.link').css("pointer-events", "none")
									} else {
										$('.link').css("pointer-events", "auto")
										$('#auth_phones .time').hide()
										clearInterval(timer)
									}
								}, 1000)
							} else {
								display2.innerHTML = '60'
							}
						}
					} else {
						// отобразим форму для ввода кода
						var display2 = document.querySelector('#confirm_phones .time span')
						var display = document.querySelector('#confirm_phones .phone_num span')

						$('#recipients').attr("disabled", true).removeClass('error-login')
						$('#send_phone').css("pointer-events", "none")
						$('#auth_phones').hide()
						$('#confirm_phones').show()
						$('#confirm_phones .time').show()

						display.innerHTML = recipients
						display2.innerHTML = '60'

						var timeLeft = parseInt(display2.innerHTML)

						var timer = setInterval(function () {
							if (--timeLeft >= 0) {
								display2.innerHTML = timeLeft
							} else {
								$('#confirm_phones .time').hide()
								clearInterval(timer)
							}
						}, 1000)
					}
				}
			}
		}
	}

	return false
})


// Массовый выбор
$(document).on('change', 'input[type=checkbox]', function () {
	var $this = $(this), $chks = $(document.getElementsByName(this.name)), $all = $chks.filter(".all_checked")

	if ($this.hasClass('all_checked')) {
		$chks.prop('checked', $this.prop('checked'))
	} else switch ($chks.filter(":checked").length) {
		case +$all.prop('checked'):
			$all.prop('checked', false).prop('indeterminate', false)
			break
		case $chks.length - !!$this.prop('checked'):
			$all.prop('checked', true).prop('indeterminate', false)
			break
		default:
			$all.prop('indeterminate', true)
	}
})

//popup_v2 common
if (document.querySelector(".popup_v2")) {

	const popups_v2 = document.querySelectorAll("[data-popup_v2-id]")

	popups_v2.forEach((popup_v2) => {
		const popup_v2Id = popup_v2.getAttribute("data-popup_v2-id")
		const openpopup_v2Buttons = document.querySelectorAll(`[data-popup_v2-open="${popup_v2Id}"]`
		)

		openpopup_v2Buttons.forEach((button) => {
			button.addEventListener("click", () => {
				popup_v2.classList.add("opened")
				document.body.classList.add("locked")
			})
		})
	})

	document.addEventListener("click", function (e) {
		let target = e.target
		if (
			target.classList.contains("popup_v2-close") ||
			target.classList.contains("popup_v2__inner")
		) {
			document.querySelectorAll(".popup_v2").forEach((popup_v2) => {
				popup_v2.classList.remove("opened")
			})
			document.body.classList.remove("locked")
		}
	})
}

function setCheckoutFieldErrorState(fieldWrap, hasError, errorMessage) {
	if (!fieldWrap || !fieldWrap.classList.contains('filed-text__wrap')) {
		return
	}

	const errorEl = fieldWrap.querySelector('.filed-text__error')
	const message = errorMessage || fieldWrap.dataset.checkoutFieldError || ''

	if (hasError) {
		fieldWrap.classList.remove('success')
		fieldWrap.classList.add('error')
		if (errorEl) {
			errorEl.textContent = message
		}
		return
	}

	fieldWrap.classList.remove('error')
	if (errorEl) {
		errorEl.textContent = ''
	}
}

function setCheckoutFieldSuccessState(fieldWrap, isSuccess) {
	if (!fieldWrap || !fieldWrap.classList.contains('filed-text__wrap')) {
		return
	}

	fieldWrap.classList.toggle('success', Boolean(isSuccess))
}

document.addEventListener('DOMContentLoaded', function () {
	var tmEl = document.getElementById('read-more');
	if(tmEl) {
		tmEl.addEventListener('click', function () {
			const currentScrollY = window.scrollY
			document.documentElement.style.scrollBehavior = 'auto'

			this.style.display = 'none'

			document.querySelectorAll('.download.hidden').forEach(function (item) {
				item.classList.remove('hidden')
			})
			window.scrollTo(0, currentScrollY)
			document.documentElement.style.scrollBehavior = 'smooth'
		})
	}

	// Валидация формы в корзине
	if (document.querySelector('.orderBlock.orderBlock-personal[data-checkout-contacts]')) {
		document.addEventListener('click', function (event) {
			const basketButton = document.querySelector('.basket__btn')
			if (basketButton && basketButton.contains(event.target) && window.CheckoutContacts) {
				window.CheckoutContacts.validateAll(true)
			}
		})
	} else if (document.querySelector('.orderBlock.orderBlock-personal')) {
		const personalBlock = document.querySelector('.orderBlock.orderBlock-personal.base-form')
		const personalRequiredInputs = personalBlock
			? personalBlock.querySelectorAll('input[required]')
			: []

		document.addEventListener('click', function (event) {
			const basketButton = document.querySelector('.basket__btn')
			const isClickOnBasketButton = basketButton && basketButton.contains(event.target)

			/* Full check only on checkout submit — not when leaving a single field */
			if (isClickOnBasketButton) {
				personalRequiredInputs.forEach(input => {
					validateInput(input)
				})
			}
		})

		// Убираем ошибку при вводе значений
		personalRequiredInputs.forEach(input => {
			const removeError = () => {
				setCheckoutFieldErrorState(input.closest('.filed-text__wrap'), false)
			}
			input.addEventListener('input', removeError)
		})


		function validateInput(input) {
			const parentCol = input.closest('.form-row__col')
			const fieldWrap = input.closest('.filed-text__wrap') || parentCol

			if (input.value.trim() === '') {
				setCheckoutFieldErrorState(fieldWrap, true)
				setCheckoutFieldSuccessState(fieldWrap, false)
				return
			}

			if (input.id === 'ORDER_PROP_2') {
				const words = input.value.trim().split(/\s+/).filter(Boolean)
				const isNameValid = words.length === 3
				setCheckoutFieldErrorState(fieldWrap, !isNameValid)
				setCheckoutFieldSuccessState(fieldWrap, isNameValid)
				return
			}

			if (input.id === 'ORDER_PROP_3') {
				const cleanNumbers = input.inputmask
					? input.inputmask.unmaskedvalue()
					: input.value.replace(/\D/g, '')
				const isPhoneValid = cleanNumbers.length === 9
				setCheckoutFieldErrorState(fieldWrap, !isPhoneValid)
				setCheckoutFieldSuccessState(fieldWrap, isPhoneValid)
				return
			}

			setCheckoutFieldErrorState(fieldWrap, false)
		}
	}
})


// Добавление файлов на странице КТП
if (document.getElementById('form-apply-files')) {
	document.getElementById('form-apply-files').addEventListener('change', function (event) {
		const files = event.target.files

		const filesList = document.getElementById('form-apply-files-list')


		// for (let i = 0; i < files.length; i++) {
		// 	const fileName = files[i].name

		// 	// Создаем элемент для файла
		// 	const fileItem = document.createElement('div')
		// 	fileItem.className = 'form-apply-files-item'

		// 	const fileNameSpan = document.createElement('span')
		// 	fileNameSpan.className = 'form-apply-files-item__name'
		// 	fileNameSpan.textContent = fileName

		// 	const deleteButton = document.createElement('span')
		// 	deleteButton.className = 'form-apply-files-item__btn-delete'
		// 	deleteButton.addEventListener('click', function () {
		// 		filesList.removeChild(fileItem)
		// 	})

		// 	fileItem.appendChild(fileNameSpan)
		// 	fileItem.appendChild(deleteButton)
		// 	filesList.appendChild(fileItem)
		// }
	})
}

//кастомный скролл
document.querySelectorAll('.custom-scroll').forEach(el => {
	new SimpleBar(el)
})
document.querySelectorAll('.custom-select-panel').forEach(el => {
	new SimpleBar(el)
})

if (window.innerWidth < 1280) {
    document.querySelectorAll('.header__bottom-list-scroll').forEach(el => {
        new SimpleBar(el, {
            autoHide: false,
            direction: 'rtl'
        });
    });
}

function isVideourokiFilterPage() {
	return /\/videouroki(\/|$)/.test(window.location.pathname);
}

function logVideourokiAjaxFilterContentMs(ms) {
	if (!isVideourokiFilterPage()) {
		return;
	}
	console.info('[videouroki] #ajaxFilterContent:', Math.round(ms), 'ms');
}

function finishVideourokiSsrListLoad() {
	if (window.__videourokiSsrPerfLogged) {
		return;
	}
	var listContainer = document.getElementById('ajaxFilterContent');
	if (!listContainer || listContainer.dataset.ssr !== '1') {
		return;
	}
	if (typeof window.initVideourokiListUi === 'function') {
		window.initVideourokiListUi(listContainer);
	}
	window.__videourokiSsrPerfLogged = true;
	logVideourokiAjaxFilterContentMs(performance.now());
}

if (isVideourokiFilterPage()) {
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', finishVideourokiSsrListLoad);
	} else {
		finishVideourokiSsrListLoad();
	}
}

var catalogFilterHistoryBound = false;

function catalogFilterNormalizeUrl(url) {
	if (!url) {
		return window.location.pathname + window.location.search;
	}

	try {
		if (/^https?:\/\//i.test(url)) {
			var parsed = new URL(url);
			if (parsed.origin === window.location.origin) {
				return parsed.pathname + parsed.search;
			}
		}
	} catch (e) {
	}

	if (url.charAt(0) === '?') {
		return window.location.pathname + url;
	}

	if (url.charAt(0) !== '/') {
		return '/' + url;
	}

	return url.split('#')[0];
}

function isCatalogFilterHistoryScope() {
	return /\/katalog(\/|$)/.test(window.location.pathname)
		|| /\/bel\/katalog(\/|$)/.test(window.location.pathname);
}

function initCatalogFilterHistoryNavigation() {
	if (catalogFilterHistoryBound || !document.getElementById('ajaxFilterContent')) {
		return;
	}

	catalogFilterHistoryBound = true;
	window.addEventListener('popstate', function () {
		if (!isCatalogFilterHistoryScope()) {
			return;
		}

		window.location.reload();
	});
}

function catalogFilterUpdateHistory(url, options) {
	var historyState = {catalogFilter: true, url: url};
	var currentUrl = window.location.pathname + window.location.search;

	if (currentUrl === url) {
		return;
	}

	if (options && options.replaceState) {
		history.replaceState(historyState, '', url);
	} else {
		history.pushState(historyState, '', url);
	}
}

function ajaxFilterContent(url, options) {
	options = options || {};

	if (!url) {
		url = document.location.pathname;
	}

	url = catalogFilterNormalizeUrl(url);
	var previousUrl = window.location.pathname + window.location.search;

	var perfEnabled = isVideourokiFilterPage();
	var requestStartedAt = perfEnabled ? performance.now() : 0;

	catalogFilterUpdateHistory(url, options);

	$.ajax({
		url: url,
		method: 'POST',
		data: { ajaxFilterContent: 'Y' },
	}).done(function (data) {
		try {
			var loader = BX('loader');

			if (loader) {
				loader.style.display = 'none';
			}

			var listContainer = document.getElementById('ajaxFilterContent');
			if (listContainer) {
				listContainer.dataset.ssr = '0';
			}
			$('#ajaxFilterContent').html(data);

			if (typeof window.initVideourokiListUi === 'function') {
				window.initVideourokiListUi(listContainer);
			}

			if (
				typeof initTextToggle === 'function'
				&& (window.location.pathname.includes('katalog') || url.includes('katalog'))
			) {
				initTextToggle();
			}

			$('#set_filter').off();
			$('#set_filter').click(function () {
				document.location.href = url;
			});

			if (perfEnabled) {
				logVideourokiAjaxFilterContentMs(performance.now() - requestStartedAt);
			}
		} catch (e) {
			console.error('ajaxFilterContent', e);
		}
	}).fail(function () {
		if (previousUrl !== url) {
			history.replaceState({}, '', previousUrl);
		}
		if (BX('loader')) {
			BX('loader').style.display = 'none';
		}
	});
}

initCatalogFilterHistoryNavigation();

function changeLanguage(lang) {
	let currentUrl = window.location.href;

	if (lang === 'ru') {
		window.location.href = currentUrl.replace('/bel/', '/');
	} else if (lang === 'bel') {
		if (!currentUrl.includes('/bel')) {
			let url = new URL(currentUrl);
			url.pathname = '/bel' + url.pathname;
			window.location.href = url.href;
		}
	}
}

document.addEventListener("DOMContentLoaded", function () {
	initCatalogFilterHistoryNavigation();

    if (document.querySelectorAll('.author-name').length > 0) {
        const authorNames = document.querySelectorAll('.author-name');

        // Функция для проверки, помещается ли текст
        function checkTextOverflow() {
            authorNames.forEach((authorName) => {
                const isOverflowing = authorName.scrollWidth > authorName.clientWidth;
                if (isOverflowing) {
                    authorName.style.pointerEvents = 'auto';
                    authorName.style.сursor = 'pointer';
                } else {
                    authorName.style.pointerEvents = 'none';
                    authorName.style.сursor = 'default';
                }
            });
        }

        checkTextOverflow();

        // Проверяем при изменении размера окна
        window.addEventListener('resize', checkTextOverflow);
    }

    // window.smartFilter = new BX.Iblock.SmartFilter();


	// setTimeout(console.log(window.smartFilter), 1000);
});