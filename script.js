(function(){
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('siteNav');
    var scrim = document.getElementById('navScrim');
    if(!toggle || !nav || !scrim) return;

    function closeMenu(){
      nav.classList.remove('open');
      scrim.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    function toggleMenu(){
      var isOpen = nav.classList.toggle('open');
      scrim.classList.toggle('open', isOpen);
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    }

    toggle.addEventListener('click', toggleMenu);
    scrim.addEventListener('click', closeMenu);
    nav.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click', closeMenu);
    });
  })();

(function(){
    var track = document.getElementById('starsTrack');
    var prev = document.querySelector('.stars-arrow.prev');
    var next = document.querySelector('.stars-arrow.next');
    if(!track || !prev || !next) return;
    function step(){
      var card = track.querySelector('.star-card');
      return card ? card.offsetWidth + 22 : 240;
    }
    prev.addEventListener('click', function(){
      track.scrollBy({left:-step(), behavior:'smooth'});
    });
    next.addEventListener('click', function(){
      track.scrollBy({left:step(), behavior:'smooth'});
    });
  })();

(function(){
    var items = document.querySelectorAll('.reveal');
    if(!items.length) return;

    if(!('IntersectionObserver' in window)){
      items.forEach(function(el){ el.classList.add('in-view'); });
      return;
    }

    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold:0.15, rootMargin:'0px 0px -60px 0px' });

    items.forEach(function(el){ observer.observe(el); });
  })();

(function(){
    var btn = document.getElementById('toTop');
    if(!btn) return;

    window.addEventListener('scroll', function(){
      btn.classList.toggle('visible', window.scrollY > 500);
    });

    btn.addEventListener('click', function(){
      window.scrollTo({top:0, behavior:'smooth'});
    });
  })();

(function(){
    var openBtn = document.getElementById('openBooking');
    var closeBtn = document.getElementById('closeBooking');
    var scrim = document.getElementById('bookingScrim');
    var form = document.getElementById('bookingForm');
    if(!openBtn || !scrim || !form) return;

    var TARGET_EMAIL = 'tomas.novak@example.com';

    function openModal(){
      scrim.classList.add('open');
      document.getElementById('bkName').focus();
    }
    function closeModal(){
      scrim.classList.remove('open');
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    scrim.addEventListener('click', function(e){
      if(e.target === scrim) closeModal();
    });

    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = document.getElementById('bkName').value.trim();
      var phone = document.getElementById('bkPhone').value.trim();
      var msg = document.getElementById('bkMsg').value.trim();

      var subject = 'Réservation de leçon — ' + name;
      var body =
        'Prénom et nom : ' + name + '\n' +
        'Numéro de téléphone : ' + phone + '\n\n' +
        'Message :\n' + (msg || '(aucun message)');

      var mailtoLink = 'mailto:' + TARGET_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailtoLink;
      closeModal();
      form.reset();
    });
  })();

(function(){
    var galleryImgs = Array.prototype.slice.call(document.querySelectorAll('.gallery .photo-slot img'));
    if(!galleryImgs.length) return;

    var scrim = document.getElementById('lightboxScrim');
    var imgEl = document.getElementById('lightboxImg');
    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    var current = 0;

    function show(index){
      current = (index + galleryImgs.length) % galleryImgs.length;
      imgEl.src = galleryImgs[current].getAttribute('src');
      imgEl.alt = galleryImgs[current].getAttribute('alt') || '';
    }
    function openLightbox(index){
      show(index);
      scrim.classList.add('open');
    }
    function closeLightbox(){
      scrim.classList.remove('open');
    }

    galleryImgs.forEach(function(img, i){
      img.addEventListener('click', function(){ openLightbox(i); });
    });

    closeBtn.addEventListener('click', closeLightbox);
    scrim.addEventListener('click', function(e){
      if(e.target === scrim) closeLightbox();
    });
    prevBtn.addEventListener('click', function(){ show(current - 1); });
    nextBtn.addEventListener('click', function(){ show(current + 1); });

    document.addEventListener('keydown', function(e){
      if(!scrim.classList.contains('open')) return;
      if(e.key === 'Escape') closeLightbox();
      if(e.key === 'ArrowLeft') show(current - 1);
      if(e.key === 'ArrowRight') show(current + 1);
    });
  })();
