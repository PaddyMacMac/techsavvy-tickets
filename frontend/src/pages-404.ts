const destination = new URL(import.meta.env.BASE_URL, window.location.origin)
destination.searchParams.set('pages-redirect', window.location.pathname + window.location.search + window.location.hash)
window.location.replace(destination.href)
