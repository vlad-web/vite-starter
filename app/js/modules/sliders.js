import Swiper from 'swiper'
import { A11y, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'

// Key = value of data-js-slider. Each slider gets its own config:
// <div class="swiper" data-js-slider="reviews">
const configs = {
	default: () => ({}),
}

export function initSliders() {
	document.querySelectorAll('[data-js-slider]').forEach((el) => {
		if (el.swiper) return

		const getConfig = configs[el.dataset.jsSlider] ?? configs.default
		new Swiper(el, { modules: [A11y, Navigation, Pagination], ...getConfig(el) })
	})
}
