import { Fancybox } from '@fancyapps/ui/dist/fancybox/'
import '@fancyapps/ui/dist/fancybox/fancybox.css'

// <a href="full.jpg" data-fancybox="gallery-name"><img ...></a>
export function initGallery() {
	Fancybox.bind('[data-fancybox]')
}
