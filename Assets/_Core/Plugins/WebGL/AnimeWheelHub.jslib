mergeInto(LibraryManager.library, {
  AnimeWheelFullscreen: function (enabled) {
    if (window.AnimeWheelHub) window.AnimeWheelHub.fullscreen(!!enabled);
  },
  AnimeWheelExitedFullscreen: function () {
    return window.AnimeWheelHub && window.AnimeWheelHub.exitedFullscreen() ? 1 : 0;
  },
  AnimeWheelPlaceHub: function (x, y, diameter, bottom, count, palette) {
    if (window.AnimeWheelHub)
      window.AnimeWheelHub.place(x, y, diameter, bottom, count, UTF8ToString(palette));
  },
  AnimeWheelHideHub: function () {
    if (window.AnimeWheelHub) window.AnimeWheelHub.hide();
  }
});
