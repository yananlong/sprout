// Resolves light/dark and the motion setting before first paint (design-spec §4.6).
// Preferences are stored locally only: 'wellness-theme' = 'light' | 'dark' (absent =
// system), 'wellness-motion' = 'reduce' | 'allow' (absent = follow the OS). No network,
// no tracking. src/ui/theme.ts keeps them live after boot.
;(function () {
  function read(key) {
    try {
      return localStorage.getItem(key)
    } catch (_) {
      return null
    }
  }
  var media = window.matchMedia('(prefers-color-scheme: dark)')
  var root = document.documentElement
  function apply() {
    var pref = read('wellness-theme') || 'system'
    var theme = pref === 'light' || pref === 'dark' ? pref : media.matches ? 'dark' : 'light'
    root.setAttribute('data-theme', theme)
    root.classList.toggle('dark', theme === 'dark')
    var meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#10200b' : '#fbf7ee')
  }
  apply()
  var motion = read('wellness-motion')
  if (motion === 'reduce' || motion === 'allow') root.setAttribute('data-motion', motion)
})()
