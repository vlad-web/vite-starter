function openModal(name) {
	const dialog = document.querySelector(`dialog[data-popup="${CSS.escape(name)}"]`)
	if (dialog && !dialog.open) dialog.showModal()
}

// Page scroll is locked in _globals.sass via :has(dialog[open]), no JS needed.
// Escape, focus trap and focus return are handled by the native <dialog>.
export function initModals() {
	document.addEventListener('click', (event) => {
		const opener = event.target.closest('[data-modal]')
		if (opener) {
			event.preventDefault()
			openModal(opener.dataset.modal)
			return
		}

		// Click on the backdrop
		if (event.target.matches('dialog[data-popup]')) {
			event.target.close()
			return
		}

		event.target.closest('[data-js-modal-close]')?.closest('dialog')?.close()
	})
}
