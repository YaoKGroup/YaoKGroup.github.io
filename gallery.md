---
layout: page
title: "Gallery"
subtitle: ""
permalink: /gallery/
---

<div id="custom-gallery-container">
  <style>
    #custom-gallery-container {
      color: var(--text-main);
    }
    
    #custom-gallery-container .gallery-filters {
      display: flex;
      gap: clamp(8px, 3vw, 30px);
      margin: 20px 0 40px 0;
      border-bottom: 1px solid #eee;
      padding-bottom: 15px;
    }

    #custom-gallery-container .filter-tag {
      font-size: 1.1rem;
      text-transform: capitalize;
      cursor: pointer;
      color: var(--ust-blue);
      padding: 5px 0;
      transition: color 0.2s ease;
      position: relative;
      font-weight: 600;
    }

    #custom-gallery-container .filter-tag:hover,
    #custom-gallery-container .filter-tag.active { 
      color: var(--gold);
    }

    #custom-gallery-container .filter-tag.active { 
      font-weight: 500; 
    }

    #custom-gallery-container .filter-tag::after {
    content: '';
    position: absolute;
    bottom: -16px;
    left: 0;
    width: 100%;
    height: 3px;
    background: var(--gold);
    transform: scaleX(0);
    transform-origin: center;
    transition: transform 0.2s ease;
    }
  
    #custom-gallery-container .filter-tag.active::after {
      transform: scaleX(1);
    }

    #custom-gallery-container .gallery-grid {
      display: block;
      column-count: 3;
      column-gap: 20px;
      width: 100%;
    }

    @media (max-width: 900px) { #custom-gallery-container .gallery-grid { column-count: 2; } }
    @media (max-width: 600px) { #custom-gallery-container .gallery-grid { column-count: 1; } }

    #custom-gallery-container .gallery-item {
      display: inline-block;
      width: 100%;
      margin-bottom: 20px;
      break-inside: avoid;
      position: relative;
      border-radius: 10px;
      overflow: hidden;
      background: #f9f9f9;
      transition: opacity 0.4s ease;
    }

    #custom-gallery-container .gallery-item.hidden { 
      display: none; 
    }

    #custom-gallery-container .gallery-item img {
      width: 100%;
      height: auto;
      display: block;
      transition: transform 0.3s ease;
    }

    #custom-gallery-container .gallery-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%);
      color: #fff;
      padding: 15px 12px 8px 12px;
      opacity: 0;
      transform: translateY(5px);
      transition: all 0.3s ease;
      pointer-events: none;
      z-index: 2;
    }
    
    #custom-gallery-container .gallery-item:hover .gallery-overlay { 
      opacity: 1; 
      transform: translateY(0); 
    }
    
    #custom-gallery-container .gallery-item:hover img { 
      transform: scale(1.05); 
    }

    .overlay-title { 
      font-family: inherit; 
      font-size: 1rem; 
      font-weight: 500; 
      display: block; 
      margin: 0 0 2px 0;
      padding: 0;
      line-height: 1.15;
    }
    .overlay-desc { 
      font-family: inherit; 
      font-size: 0.8rem; 
      opacity: 0.9; 
      display: block;
      line-height: 1.2; 
      margin: 0;
      padding: 0;
    }

    #custom-gallery-container .gallery-like-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 3;
      width: 34px;
      height: 34px;
      border: none;
      background: transparent;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      opacity: 0;
      pointer-events: none;
      transform: translateY(-5px);
      transition: all 0.3s ease;
    }
    #custom-gallery-container .gallery-item:hover .gallery-like-btn,
    #custom-gallery-container .gallery-item:focus-within .gallery-like-btn {
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0);
    }
    #custom-gallery-container .gallery-item:hover .gallery-like-btn:hover {
      background: transparent;
      transform: scale(1.15);
    }
    #custom-gallery-container .gallery-like-btn:focus {
      outline: none;
    }
    #custom-gallery-container .gallery-like-btn svg {
      width: 22px;
      height: 22px;
      fill: none;
      stroke: #fff;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.55));
      transition: transform 0.2s ease, fill 0.2s ease, stroke 0.2s ease;
    }
    #custom-gallery-container .gallery-like-btn.liked svg {
      fill: var(--gold-hover, #D4A017);
      stroke: var(--gold-hover, #D4A017);
      filter: drop-shadow(0 1px 6px rgba(153, 102, 0, 0.5));
      transform: scale(1.1);
    }
  </style>

  <div class="gallery-filters">
    <span class="filter-tag active" data-filter="all">all</span>
    <span class="filter-tag" data-filter="media">media</span>
    <span class="filter-tag" data-filter="moments">moments</span>
    <span class="filter-tag" data-filter="bites">Bites</span>
    <span class="filter-tag" data-filter="captures">captures</span>
  </div>

  <div class="gallery-grid" id="gallery-grid">
    <div class="gallery-item" data-category="bites">
      <img src="{{ site.baseurl }}/photos/bites/261222.jpg" alt="261222">
      <div class="gallery-overlay">
        <span class="overlay-title">Winter Solstice</span>
        <span class="overlay-desc">2026-12-22 · We had tangyuan</span>
      </div>
    </div>
    <div class="gallery-item" data-category="bites">
      <img src="{{ site.baseurl }}/photos/bites/261202.jpg" alt="261202">
      <div class="gallery-overlay">
        <span class="overlay-title">Celebrating Garson becoming Dr. Chen</span>
        <span class="overlay-desc">2026-12-02 · Chaoshan beef hot pot</span>
      </div>
    </div>
    <div class="gallery-item" data-category="bites">
      <img src="{{ site.baseurl }}/photos/bites/261026.jpg" alt="261026">
      <div class="gallery-overlay">
        <span class="overlay-title">Tsang Shiu Tim Art Hall</span>
        <span class="overlay-desc">HKUST Materials Forum 2026 cum Establishment Ceremony of the Department of Materials</span>
      </div>
    </div>
    <div class="gallery-item" data-category="bites">
      <img src="{{ site.baseurl }}/photos/bites/261008.jpg" alt="261008">
      <div class="gallery-overlay">
        <span class="overlay-title">南北小廚</span>
        <span class="overlay-desc">2026-10-08 · Dim sum</span>
      </div>
    </div>
    <div class="gallery-item" data-category="bites">
      <img src="{{ site.baseurl }}/photos/bites/261005.jpg" alt="261005">
      <div class="gallery-overlay">
        <span class="overlay-title">南北小廚</span>
        <span class="overlay-desc">2026-10-05</span>
      </div>
    </div>
    <div class="gallery-item" data-category="bites">
      <img src="{{ site.baseurl }}/photos/bites/261004.jpg" alt="261004">
      <div class="gallery-overlay">
        <span class="overlay-title">Hung Kee Seafood</span>
        <span class="overlay-desc">2026-10-04</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-12-hkust-gz-advanced-device-forum.jpg" alt="Advanced Device Forum 2026 at HKUST (Guangzhou)">
      <div class="gallery-overlay">
        <span class="overlay-title">Advanced Device Forum 2026 at HKUST (Guangzhou)</span>
        <span class="overlay-desc">Dec. 2026</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-12-cksri-gz-visit.jpg" alt="Visit to CKSRI at HKUST (Guangzhou)">
      <div class="gallery-overlay">
        <span class="overlay-title">Visit to CKSRI at HKUST (Guangzhou)</span>
        <span class="overlay-desc">Dec. 2026</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-12-ieee-epic-wen-jung-li.jpg" alt="With conference chair Prof. Wen Jung Li at IEEE-EPIC 2026">
      <div class="gallery-overlay">
        <span class="overlay-title">With conference chair Prof. Wen Jung Li at IEEE-EPIC 2026</span>
        <span class="overlay-desc">Dec. 2026</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-12-hkbu-physics-seminar-group.jpg" alt="Group photo at the HKBU Department of Physics seminar">
      <div class="gallery-overlay">
        <span class="overlay-title">Group photo at the HKBU Department of Physics seminar</span>
        <span class="overlay-desc">1 Dec. 2026</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-11-yu-lab-alumni-reunion-01.jpg" alt="Yu Lab alumni reunion at HKUST, Nov.2026">
      <div class="gallery-overlay">
        <span class="overlay-title">Yu Lab alumni reunion at HKUST, Nov.2026</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-11-yu-lab-alumni-reunion-02.jpg" alt="Yu Lab alumni reunion at HKUST, Nov.2026">
      <div class="gallery-overlay">
        <span class="overlay-title">Yu Lab alumni reunion at HKUST, Nov.2026</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-11-bmemat-am-symposium.jpg" alt="BMEMat-AM joint symposium, Nov.2026.">
      <div class="gallery-overlay">
        <span class="overlay-title">BMEMat-AM joint symposium, Nov.2026.</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-moments-new-01.jpg" alt="Group at dinner">
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-moments-new-02.jpg" alt="Three people with the Hong Kong skyline">
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-moments-new-03.jpg" alt="Two people dining together">
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-moments-new-04.jpg" alt="Two people outside the School of Integrated Circuits">
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-moments-new-05.jpg" alt="Group at a seafood restaurant">
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/260905VR.jpg" alt="260905">
      <div class="gallery-overlay">
        <span class="overlay-title">VR Testing</span>
        <span class="overlay-desc">Trying out hand recognition and more in VR. Captured by Denis</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/260904VR.jpg" alt="260904">
      <div class="gallery-overlay">
        <span class="overlay-title">VR Device Reporting for Duty</span>
        <span class="overlay-desc">Denis practically flew over to see it and stayed excited all evening</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/260901ic.jpg" alt="260901">
      <div class="gallery-overlay">
        <span class="overlay-title">Working on the Task</span>
        <span class="overlay-desc">We happened to pass by a back-to-school event offering free ice cream, one each for Lan, Gangsheng, and Xiaowen</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/260831roboarm.jpg" alt="260831">
      <div class="gallery-overlay">
        <span class="overlay-title">Assembling the Robotic Arm</span>
        <span class="overlay-desc">Xiaowen is watering Gangsheng during the robotic arm assembly session. Captured by Lan</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/260827 ISD ori.jpg" alt="260827">
      <div class="gallery-overlay">
        <span class="overlay-title">ISD Orientation</span>
        <span class="overlay-desc">Prof. Yao takes the stage to introduce himself</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/260825 RI lecture.jpg" alt="260825">
      <div class="gallery-overlay">
        <span class="overlay-title">CKSRI Seminar</span>
        <span class="overlay-desc">Soft Electronic Systems for Haptics, Robotics Sensing and Healthcare</span>
      </div>
    </div>
    <div class="gallery-item" data-category="moments">
      <img src="{{ site.baseurl }}/photos/moments/2026-group-photo.jpg?v=20260822" alt="YAO Research Group photo">
      <div class="gallery-overlay">
        <span class="overlay-title">Group Photo</span>
        <span class="overlay-desc">YAO Research Group gathering</span>
      </div>
    </div>
    <div class="gallery-item" data-category="bites">
      <img src="{{ site.baseurl }}/photos/bites/260516.jpeg" alt="260516">
      <div class="gallery-overlay">
        <span class="overlay-title">南北小廚</span>
        <span class="overlay-desc">2026-05-16</span>
      </div>
    </div>
    <div class="gallery-item" data-category="media">
      <img src="{{ site.baseurl }}/photos/media/arn.png" alt="arn">
      <div class="gallery-overlay">
        <span class="overlay-title">Asia Research News</span>
        <span class="overlay-desc">Ultrathin, wireless palm patch brings touch to virtual reality</span>
      </div>
    </div>
    <div class="gallery-item" data-category="media">
      <img src="{{ site.baseurl }}/photos/media/TVB.png" alt="tvb">
      <div class="gallery-overlay">
        <span class="overlay-title">TVB HK</span>
        <span class="overlay-desc">城大研發電子皮膚觸感反饋技術 冀提升虛擬實境體驗</span>
      </div>
    </div>
    <div class="gallery-item" data-category="captures">
      <img src="{{ site.baseurl }}/photos/cpt/YKM1194.jpg" alt="YKM1194">
      <div class="gallery-overlay">
        <span class="overlay-desc">Hermosa Beach, Los Angeles</span>
      </div>
    </div>
    <div class="gallery-item" data-category="captures">
      <img src="{{ site.baseurl }}/photos/cpt/YKM1216.jpg" alt="YKM1216">
      <div class="gallery-overlay">
        <span class="overlay-desc">Hermosa Beach, Los Angeles</span>
      </div>
    </div>
    <div class="gallery-item" data-category="captures">
      <img src="{{ site.baseurl }}/photos/cpt/YKM1514.jpg" alt="YKM1514">
      <div class="gallery-overlay">
        <span class="overlay-desc">Hermosa Beach, Los Angeles</span>
      </div>
    </div>
    <div class="gallery-item" data-category="captures">
      <img src="{{ site.baseurl }}/photos/cpt/YKM1231.jpg" alt="YKM1231">
      <div class="gallery-overlay">
        <span class="overlay-desc">Hermosa Beach, Los Angeles</span>
      </div>
    </div>
    <div class="gallery-item" data-category="captures">
      <img src="{{ site.baseurl }}/photos/cpt/YKM240919.jpg" alt="YKM240919">
      <div class="gallery-overlay">
        <span class="overlay-desc">Sunset at the Pacific Coast of California</span>
      </div>
    </div>
  </div>

  <script>
    document.addEventListener("DOMContentLoaded", function() {
      const filters = document.querySelectorAll('#custom-gallery-container .filter-tag');
      const items = document.querySelectorAll('#custom-gallery-container .gallery-item');
      filters.forEach(filter => {
        filter.addEventListener('click', function() {
          filters.forEach(f => f.classList.remove('active'));
          this.classList.add('active');
          const selectedFilter = this.getAttribute('data-filter');
          items.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (selectedFilter === 'all' || selectedFilter === itemCategory) {
              item.classList.remove('hidden');
            } else {
              item.classList.add('hidden');
            }
          });
        });
      });

      const STORAGE_KEY = 'yaok_gallery_likes_v1';
      const SENT_KEY = 'yaok_gallery_likes_sent_v1';
      let sentSet;
      try {
        sentSet = new Set(JSON.parse(localStorage.getItem(SENT_KEY) || '[]'));
      } catch (e) {
        sentSet = new Set();
      }
      function saveSent() {
        try {
          localStorage.setItem(SENT_KEY, JSON.stringify(Array.from(sentSet)));
        } catch (e) {}
      }
      let likedSet;
      try {
        likedSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
      } catch (e) {
        likedSet = new Set();
      }
      function saveLikes() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(likedSet)));
        } catch (e) {}
      }
      items.forEach(item => {
        const img = item.querySelector('img');
        if (!img) return;
        const src = (img.getAttribute('src') || '').split('?')[0];
        const match = src.match(/photos\/(.+)$/);
        const photoId = match ? match[1] : src;
        const titleEl = item.querySelector('.overlay-title');
        const photoTitle = titleEl ? titleEl.textContent.trim() : (img.getAttribute('alt') || photoId);
        const category = item.getAttribute('data-category') || 'other';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gallery-like-btn' + (likedSet.has(photoId) ? ' liked' : '');
        btn.setAttribute('aria-label', 'Like ' + photoTitle);
        btn.setAttribute('aria-pressed', likedSet.has(photoId) ? 'true' : 'false');
        btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';

        btn.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          const nowLiked = !likedSet.has(photoId);
          if (nowLiked) {
            likedSet.add(photoId);
            btn.classList.add('liked');
            btn.setAttribute('aria-pressed', 'true');
            if (!sentSet.has(photoId)) {
              sentSet.add(photoId);
              saveSent();
              if (typeof window.umami !== 'undefined' && typeof window.umami.track === 'function') {
                window.umami.track('gallery_like', { photo: photoId, title: photoTitle, category: category, lang: 'en' });
              }
              if (typeof window.gtag === 'function') {
                window.gtag('event', 'gallery_like', { photo_id: photoId, photo_title: photoTitle, photo_category: category, page_lang: 'en' });
              }
            }
          } else {
            likedSet.delete(photoId);
            btn.classList.remove('liked');
            btn.setAttribute('aria-pressed', 'false');
          }
          saveLikes();
        });
        item.appendChild(btn);
      });
    });
  </script>
</div>
