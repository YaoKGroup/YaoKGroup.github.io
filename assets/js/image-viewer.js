(function () {
  'use strict';

  function initImageViewer() {
    const selector = '.home-news-item img, .research-carousel-slide img, #journalCarousel .cover-wrapper img, .pub-images img';
    const images = document.querySelectorAll(selector);
    if (!images.length) return;

    const isChinese = document.documentElement.lang.toLowerCase().startsWith('zh');
    const label = isChinese ? '查看大图' : 'View enlarged image';
    const dialog = document.createElement('dialog');
    dialog.className = 'image-viewer';
    dialog.setAttribute('aria-label', isChinese ? '图片预览' : 'Image preview');

    const closeButton = document.createElement('button');
    closeButton.className = 'image-viewer-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', isChinese ? '关闭图片' : 'Close image');
    closeButton.textContent = '\u00d7';

    const preview = document.createElement('img');
    dialog.append(closeButton, preview);
    document.body.appendChild(dialog);

    let opener = null;
    function openImage(image) {
      opener = image;
      preview.src = image.currentSrc || image.src;
      preview.alt = image.alt || '';
      document.documentElement.classList.add('image-viewer-open');
      dialog.showModal();
      closeButton.focus();
    }

    images.forEach(function (image) {
      image.classList.add('image-viewer-trigger');
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', image.alt ? label + ': ' + image.alt : label);
      image.tabIndex = image.closest('.research-carousel') ? -1 : 0;
    });

    document.querySelectorAll('.research-carousel').forEach(function (carousel) {
      const slides = carousel.querySelectorAll('.research-carousel-slide img');
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            entry.target.tabIndex = entry.isIntersecting ? 0 : -1;
          });
        }, { root: carousel, threshold: 0.5 });
        slides.forEach(function (image) { observer.observe(image); });
      } else {
        slides.forEach(function (image) { image.tabIndex = 0; });
      }
    });

    document.addEventListener('click', function (event) {
      const image = event.target.closest(selector);
      if (!image) return;
      event.preventDefault();
      openImage(image);
    });

    document.addEventListener('keydown', function (event) {
      if ((event.key !== 'Enter' && event.key !== ' ') || !event.target.matches(selector)) return;
      event.preventDefault();
      openImage(event.target);
    });

    closeButton.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      document.documentElement.classList.remove('image-viewer-open');
      preview.removeAttribute('src');
      if (opener && opener.isConnected) opener.focus();
      opener = null;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImageViewer);
  } else {
    initImageViewer();
  }
}());
