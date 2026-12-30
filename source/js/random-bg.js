(function () {
  var desktopCovers = [
    'https://esaimg.cdn1.vip/i/6b34f7342ebdc_1798633268.webp',
    'https://esaimg.cdn1.vip/i/6b34f73470a0c_1798633268.webp',
    'https://esaimg.cdn1.vip/i/6b34f736d8a1d_1798633270.webp',
    'https://esaimg.cdn1.vip/i/6b34f737b5ab7_1798633271.webp'
  ];
  var mobileCovers = [
    'https://esaimg.cdn1.vip/i/6b350289943ae_1798636169.webp',
    'https://esaimg.cdn1.vip/i/6b35028920612_1798636169.webp',
    'https://esaimg.cdn1.vip/i/6b35028edd25b_1798636174.webp',
    'https://esaimg.cdn1.vip/i/6b35028c9d69d_1798636172.webp'
  ];
  var covers = window.innerWidth <= 768 ? mobileCovers : desktopCovers;
  var pick = covers[Math.floor(Math.random() * covers.length)];
  function apply() {
    var header = document.getElementById('page-header');
    if (header) header.style.backgroundImage = 'url(' + pick + ')';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
  document.addEventListener('pjax:complete', apply);
})();
