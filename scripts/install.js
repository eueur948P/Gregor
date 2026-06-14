let deferredPrompt = null

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault()
  deferredPrompt = e

  setTimeout(() => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
    }
  }, 1500)
})