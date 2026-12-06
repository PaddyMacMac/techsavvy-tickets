export const restorePage = () => {
  const current = new URL(window.location.href)
  const path = current.searchParams.get('pages-redirect')
  if (current.pathname !== import.meta.env.BASE_URL || !path?.startsWith('/') || path.startsWith('//')) return

  const target = new URL(path, current.origin)
  if (target.origin === current.origin && target.pathname.startsWith(import.meta.env.BASE_URL)) {
    window.history.replaceState(null, '', target.pathname + target.search + target.hash)
  }
}
