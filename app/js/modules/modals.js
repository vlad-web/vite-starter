function openModal(name) {
	const dialog = document.querySelector(`dialog[data-popup="${CSS.escape(name)}"]`)
	if (dialog && !dialog.open) dialog.showModal()
}

// A click on the dialog's own padding also targets the dialog, so compare coordinates
function isBackdropClick(event) {
	if (!event.target.matches('dialog[data-popup]')) return false
	const box = event.target.getBoundingClientRect()
	return (
		event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
	)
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

		if (isBackdropClick(event)) {
			event.target.close()
			return
		}

		event.target.closest('[data-js-modal-close]')?.closest('dialog')?.close()
	})
}
