(function (w) {
	var CHECKOUT_PRICE_DECIMALS = 2;
	var CHECKOUT_CURRENCY_LIGATURE = 'BYN';
	var ASIDE_PRICE_SELECTOR = '.price_total, .price_total_select, .delivery_summ';

	if (!w.formatCheckoutAsidePriceHtml) {
		w.formatCheckoutAsidePriceHtml = function (amount) {
			var value = Number(amount);
			if (!isFinite(value)) {
				value = 0;
			}

			return value.toFixed(CHECKOUT_PRICE_DECIMALS)
				+ '<span class="price-currency">'
				+ CHECKOUT_CURRENCY_LIGATURE
				+ '</span>';
		};
	}

	if (!w.normalizeCheckoutAsidePriceHtml) {
		w.normalizeCheckoutAsidePriceHtml = function (raw) {
			var html = String(raw == null ? '' : raw);
			if (html.indexOf('price-currency') !== -1) {
				return html;
			}

			return w.formatCheckoutAsidePriceHtml(parseFloat(String(html).replace(',', '.')));
		};
	}

	function isAsidePriceCollection($nodes) {
		return $nodes.length > 0 && $nodes.length === $nodes.filter(ASIDE_PRICE_SELECTOR).length;
	}

	function installJqueryGuard() {
		var $ = w.jQuery;
		if (!$ || !$.fn || $.fn.__checkoutAsidePriceGuard) {
			return;
		}

		$.fn.__checkoutAsidePriceGuard = true;

		var origText = $.fn.text;
		var origHtml = $.fn.html;
		var origAppend = $.fn.append;

		$.fn.text = function () {
			if (arguments.length && isAsidePriceCollection(this)) {
				return origHtml.call(this, w.normalizeCheckoutAsidePriceHtml(arguments[0]));
			}

			return origText.apply(this, arguments);
		};

		$.fn.html = function () {
			if (arguments.length && typeof arguments[0] !== 'function' && isAsidePriceCollection(this)) {
				return origHtml.call(this, w.normalizeCheckoutAsidePriceHtml(arguments[0]));
			}

			return origHtml.apply(this, arguments);
		};

		$.fn.append = function () {
			if (arguments.length === 1 && typeof arguments[0] === 'string' && arguments[0] !== '' && isAsidePriceCollection(this)) {
				return origHtml.call(this, w.normalizeCheckoutAsidePriceHtml(arguments[0]));
			}

			return origAppend.apply(this, arguments);
		};
	}

	installJqueryGuard();
	if (w.document) {
		w.document.addEventListener('DOMContentLoaded', installJqueryGuard);
	}
})(window);
