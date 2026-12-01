// Webinars: close registration at the webinar's start time.
//
// The site is static, so the build decides "upcoming" vs "past" using the
// time of the build. This script repeats that check in the visitor's
// browser against each webinar's start time (data-webinar-start, Unix
// seconds), so the Register button and the Upcoming card stay up for the
// whole webinar day and disappear exactly when the session begins — no
// rebuild needed.
(function () {
  function hasStarted(el) {
    var start = parseInt(el.getAttribute('data-webinar-start'), 10);
    return !isNaN(start) && Date.now() >= start * 1000;
  }

  function showPastMarkers(root) {
    root.querySelectorAll('[data-webinar-past-only]').forEach(function (el) {
      el.hidden = false;
    });
  }

  function update() {
    // Single webinar page: drop the Register button, show "Past event".
    var article = document.querySelector('article[data-webinar-start]');
    if (article && hasStarted(article)) {
      article.querySelectorAll('[data-webinar-register]').forEach(function (btn) {
        btn.remove();
      });
      showPastMarkers(article);
    }

    // List page: move started webinars from Upcoming to the top of Past.
    var upcoming = document.querySelector('[data-webinar-grid="upcoming"]');
    var past = document.querySelector('[data-webinar-grid="past"]');
    if (!upcoming || !past) return;

    var started = Array.prototype.filter.call(
      upcoming.querySelectorAll('[data-webinar-start]'), hasStarted
    );
    if (!started.length) return;

    // Upcoming is sorted oldest-first and Past newest-first, so prepending
    // in order keeps Past sorted.
    started.forEach(function (card) {
      showPastMarkers(card);
      past.insertBefore(card, past.firstChild);
    });

    var upcomingEmpty = !upcoming.querySelector('[data-webinar-start]');
    upcoming.hidden = upcomingEmpty;
    var upcomingMsg = document.querySelector('[data-webinar-empty="upcoming"]');
    if (upcomingMsg) upcomingMsg.hidden = !upcomingEmpty;

    past.hidden = false;
    var pastMsg = document.querySelector('[data-webinar-empty="past"]');
    if (pastMsg) pastMsg.hidden = true;
  }

  update();
  // Keep an open tab honest too: re-check every minute.
  setInterval(update, 60 * 1000);
})();
