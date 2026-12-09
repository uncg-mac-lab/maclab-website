// News page slideshows: the previous and next buttons, the left and right
// arrow keys, and swiping on a phone step through one news item's photos.
(function () {
  var shows = document.querySelectorAll("[data-slideshow]");

  Array.prototype.forEach.call(shows, function (show) {
    var slides = show.querySelectorAll(".slide");
    var count = show.querySelector(".slideshow-count");
    var current = 0;
    if (slides.length < 2) return;

    function go(n) {
      slides[current].classList.remove("is-active");
      current = (n + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      count.textContent = current + 1 + " of " + slides.length;
    }

    show.querySelector(".slideshow-prev").addEventListener("click", function () {
      go(current - 1);
    });
    show.querySelector(".slideshow-next").addEventListener("click", function () {
      go(current + 1);
    });

    show.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") go(current - 1);
      if (event.key === "ArrowRight") go(current + 1);
    });

    var startX = null;
    show.addEventListener("touchstart", function (event) {
      startX = event.touches[0].clientX;
    }, { passive: true });
    show.addEventListener("touchend", function (event) {
      if (startX === null) return;
      var moved = event.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(moved) > 40) go(current + (moved < 0 ? 1 : -1));
    });

    show.querySelector(".slideshow-controls").hidden = false;
  });
})();
