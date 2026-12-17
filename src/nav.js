// add/rename/reorder nav stuff here
// then add matching <Route> in App.jsx
export const NAV_ITEMS = [
  { label: 'about', path: '/', color: '#c76c6a' },
  { label: 'projects', path: '/projects', color: '#eac327' },
  { label: 'experience', path: '/experience', color: '#9abd48' },
  { label: 'interests', path: '/interests', color: '#588eaf' },
  { label: 'resume', path: '/resume', color: '#684e9e' },
]

// accent for curr page
export function accentFor(pathname) {
  const match = NAV_ITEMS.find((item) =>
    item.path === '/' ? pathname === '/' : pathname.startsWith(item.path)
  )
  return (match ?? NAV_ITEMS[0]).color
}
