
  $(function () {
    // HERO BACKGROUND FALLBACK: Çok aşamalı deneme (jpg -> webp)
    (function() {
      function setHeroBg(src) {
        // CSS'yi override ederek bulunan görseli uygula (gradient katmanı korunur)
        $('.hero')
          .css('background-image', "url('" + src + "'), linear-gradient(180deg, #0f0f10 0%, #1b1b1c 100%)")
          .removeClass('hero--image-error')
          .addClass('hero--image-ok');
      }

      function trySequence(sources) {
        var i = 0;
        function tryNext() {
          if (i >= sources.length) {
            // Hiçbiri yüklenemedi: gradient'e düş
            $('.hero').addClass('hero--image-error');
            return;
          }
          var src = sources[i++];
          var img = new Image();
          img.onload = function() { setHeroBg(src); };
          img.onerror = tryNext;
          img.src = src;
        }
        tryNext();
      }

      // Sıralı deneme: önce JPG, sonra WEBP
      trySequence([
        'images/site-cover.jpg',
        'images/site-cover.webp'
      ]);
    })();


    // MENU
    $('.navbar-collapse a').on('click',function(){
      $(".navbar-collapse").collapse('hide');
    });

    // NAVBAR: Mobilde en üstte şeffaf, aşağıda koyu
    function applyNavbarState() {
      var isMobile = $(window).width() <= 992; // CSS breakpoint ile uyumlu
      var atTop = $(window).scrollTop() <= 100;
      var menuOpen = $('.navbar-collapse').hasClass('show');

      if (isMobile) {
        if (atTop && !menuOpen) {
          $('.navbar').removeClass('show-navbar');
        } else {
          $('.navbar').addClass('show-navbar');
        }
      } else {
        // Desktop davranışı: sadece scroll ile koyulaştır
        if ($(window).scrollTop() > 100) {
          $('.navbar').addClass('show-navbar');
        } else {
          $('.navbar').removeClass('show-navbar');
        }
      }
    }

    // İlk yüklemede ve olaylarda uygula
    applyNavbarState();
    $(window).on('scroll resize', applyNavbarState);
    $('.navbar-collapse').on('shown.bs.collapse hidden.bs.collapse', applyNavbarState);

    // AOS ANIMATION
    AOS.init({
      disable: 'mobile',
      duration: 800,
      anchorPlacement: 'center-bottom'
    });


    // SMOOTHSCROLL NAVBAR
    $(function() {
      $('.navbar a, .hero-text a').on('click', function(event) {
        var $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top - 49
        }, 1000);
        event.preventDefault();
      });
    });    

    // ===== FAALIYET ALANLARI INTERACTIVE =====
    // Sayfa ilk açıldığında trafik aktif olsun
    setTimeout(function() {
      $('.faMosaic').addClass('show-trafik');
      $('.faTile[data-fa="trafik"]').addClass('active');
      
      // Mobilde ilk kart büyük olsun
      if ($(window).width() <= 968) {
        $('.faTile[data-fa="trafik"]').addClass('mobile-active');
      }
    }, 100);

    // Desktop - Hover yapıldığında tüm kolonlarda aynı resmi puzzle gibi göster
    $('.faTile').on('mouseenter', function(e) {
      if ($(window).width() > 968) {
        const faType = $(this).attr('data-fa');
        $('.faMosaic').removeClass('show-trafik show-ceza show-idare show-aile');
        $('.faMosaic').addClass('show-' + faType);
        $('.faTile').removeClass('active');
        $(this).addClass('active');
      }
    });

    // Mobilde tap/click ile çalışması
    $('.faTile').on('click touchstart', function(e) {
      if ($(window).width() <= 968) {
        e.preventDefault();
        const faType = $(this).attr('data-fa');
        
        // Puzzle değiştir
        $('.faMosaic').removeClass('show-trafik show-ceza show-idare show-aile');
        $('.faMosaic').addClass('show-' + faType);
        
        // Sadece tıklanan kartı büyüt, diğerlerini küçült
        $('.faTile').removeClass('mobile-active');
        $(this).addClass('mobile-active');
      }
    });

    // Desktop'ta mouse çekince trafike dön
    $('.faMosaic').on('mouseleave', function() {
      if ($(window).width() > 968) {
        $(this).removeClass('show-trafik show-ceza show-idare show-aile');
        $(this).addClass('show-trafik');
        $('.faTile').removeClass('active');
        $('.faTile[data-fa="trafik"]').addClass('active');
      }
    });

  });


    

