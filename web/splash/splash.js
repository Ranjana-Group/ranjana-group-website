// Branded loading screen (see index.html): fades out once Flutter has drawn
// its first frame, or after 2 seconds at most, whichever comes first.
(function () {
  var splash = document.getElementById('splash');
  if (!splash) return;
  var done = false;
  function hide() {
    if (done) return;
    done = true;
    splash.classList.add('splash-hide');
    setTimeout(function () {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    }, 200);
  }
  window.addEventListener('flutter-first-frame', hide, { once: true });
  // Never show the loading screen for more than 2 seconds.
  setTimeout(hide, 2000);
})();
