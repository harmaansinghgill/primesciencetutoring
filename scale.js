// The zoom slider on the home page: one stop at a time, from a proton to everything we can see.
(function () {
  var box = document.querySelector('[data-scale]');
  if (!box) return;
  var stops = Array.prototype.slice.call(box.querySelectorAll('.stop'));
  var control = box.querySelector('.scale-control');
  var slider = control.querySelector('input');
  var buttons = Array.prototype.slice.call(control.querySelectorAll('[data-zoom]'));

  function show() {
    var at = Number(slider.value);
    stops.forEach(function (stop, i) {
      stop.classList.toggle('is-shown', i === at);
      // Smaller things grow as you zoom in on them, and bigger things shrink into view
      stop.style.setProperty('--from', i < at ? 0.6 : 1.4);
    });
    slider.setAttribute('aria-valuetext', stops[at].querySelector('h3').textContent + ', ' + stops[at].querySelector('.stop-size span').textContent);
    buttons.forEach(function (b) { b.disabled = Number(b.dataset.zoom) < 0 ? at === 0 : at === stops.length - 1; });
  }
  slider.addEventListener('input', show);
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { slider.value = Number(slider.value) + Number(b.dataset.zoom); show(); });
  });
  box.classList.add('is-on');
  control.hidden = false;
  show();
})();
