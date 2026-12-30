// Applies the saved theme before first paint.
(function () {
  var saved = null
  try { saved = localStorage.getItem('theme') } catch (e) { /* storage blocked */ }
  var dark = saved ? saved === 'dark' : !window.matchMedia('(prefers-color-scheme: light)').matches
  document.documentElement.classList.toggle('dark', dark)
})()
