import '@scss/main.sass'

import { initModals } from './modules/modals.js'

initModals()

// Libraries are loaded only on pages that actually contain the component
if (document.querySelector('[data-js-slider]')) {
	import('./modules/sliders.js')
		.then(({ initSliders }) => initSliders())
		.catch((error) => console.error('Sliders failed to load', error))
}

if (document.querySelector('[data-fancybox]')) {
	import('./modules/gallery.js')
		.then(({ initGallery }) => initGallery())
		.catch((error) => console.error('Gallery failed to load', error))
}
