



document.addEventListener('DOMContentLoaded', function () {
    new Splide('.auto-scorling', {
      type   : 'loop',
      drag   : 'free',
      arrows : false,
      pagination: false,
      focus  : 'center',
      perPage: 5,
      
      autoScroll: {
        speed: 1,
      },

      breakpoints: {
        768: {
          perPage: 3,
        }
     }
    }).mount( window.splide.Extensions );
  });


  document.addEventListener('DOMContentLoaded', function () {
    new Splide('.auto-scorling-right', {
      type   : 'loop',
      drag   : 'free',
      arrows : false,
      pagination: false,
      focus  : 'center',
      perPage: 5,
      autoScroll: {
        speed: -1,
      },
      breakpoints: {
        768: {
          perPage: 3,
        }
     }
    }).mount( window.splide.Extensions );
  });






  document.addEventListener('DOMContentLoaded', function () {
    new Splide('.industries-slide2', {
      direction: 'ttb',        // vertical direction
      height: '600px',         // required for vertical mode
      wheel: false,             // mouse wheel support
      wheelSleep: 500,     
      gap: '50px',       // cooldown between wheel scrolls
      drag: 'free',            // enable drag‑free mode
      perPage: 5,              // three slides visible at once
      type: 'loop',            // continuous looping
      pagination: false,       // hide pagination (optional)
      arrows: false,           // hide arrows (optional)
      autoScroll: {
        speed: -0.9,              // scroll speed (pixels per frame)
        autoStart: true,       // start automatically
        pauseOnHover: true,    // pause scroll when hovered
        pauseOnFocus: true,    // pause scroll when an element inside gains focus
        rewind: false          // whether to rewind at the end (looping already handles this)
      },
      breakpoints: {
        768: {
          direction: '', 
          perPage: 3,  
          gap: '20px', 
          height: 'auto',
        }
     }
    }).mount(window.splide.Extensions);
  });



  document.addEventListener('DOMContentLoaded', function () {
    new Splide('.industries-slide3', {
      direction: 'ttb',        // vertical direction
      height: '600px',         // required for vertical mode
      wheel: false,             // mouse wheel support
      wheelSleep: 500,     
      gap: '50px',       // cooldown between wheel scrolls
      drag: 'free',            // enable drag‑free mode
      perPage: 5,              // three slides visible at once
      type: 'loop',            // continuous looping
      pagination: false,       // hide pagination (optional)
      arrows: false,           // hide arrows (optional)
      autoScroll: {
        speed: 0.9,               // scroll speed (pixels per frame)
        autoStart: true,       // start automatically
        pauseOnHover: true,    // pause scroll when hovered
        pauseOnFocus: true,    // pause scroll when an element inside gains focus
        rewind: false          // whether to rewind at the end (looping already handles this)
      },
      breakpoints: {
        768: {
          direction: '', 
          perPage: 3,  
          gap: '20px', 
          height: 'auto',
        }
     }


    }).mount(window.splide.Extensions);
  });



  
  document.addEventListener('DOMContentLoaded', function () {
    new Splide('.industries-slide4', {
      direction: 'ttb',        // vertical direction
      height: '600px',         // required for vertical mode
      wheel: false,             // mouse wheel support
      wheelSleep: 500,     
      gap: '50px',       // cooldown between wheel scrolls
      drag: 'free',            // enable drag‑free mode
      perPage: 5,              // three slides visible at once
      type: 'loop',            // continuous looping
      pagination: false,       // hide pagination (optional)
      arrows: false,           // hide arrows (optional)
      
      autoScroll: {
        speed: -0.9,                 // scroll speed (pixels per frame)
        autoStart: true,       // start automatically
        pauseOnHover: true,    // pause scroll when hovered
        pauseOnFocus: true,    // pause scroll when an element inside gains focus
        rewind: false          // whether to rewind at the end (looping already handles this)
      },
      breakpoints: {
        768: {
          direction: '', 
          perPage: 3,  
          gap: '20px', 
          height: 'auto',
        }
     }
      
    }).mount(window.splide.Extensions);
  });


    
  document.addEventListener('DOMContentLoaded', function () {
    new Splide('.industries-slide5', {
      direction: 'ttb',        // vertical direction
      height: '600px',         // required for vertical mode
      wheel: false,             // mouse wheel support
      wheelSleep: 500,     
      gap: '50px',       // cooldown between wheel scrolls
      drag: 'free',            // enable drag‑free mode
      perPage: 5,              // three slides visible at once
      type: 'loop',            // continuous looping
      pagination: false,       // hide pagination (optional)
      arrows: false,           // hide arrows (optional)
      autoScroll: {
        speed: 0.9,              // scroll speed (pixels per frame)
        autoStart: true,       // start automatically
        pauseOnHover: true,    // pause scroll when hovered
        pauseOnFocus: true,    // pause scroll when an element inside gains focus
        rewind: false          // whether to rewind at the end (looping already handles this)
      },
      breakpoints: {
        768: {
          direction: '', 
          perPage: 3,  
          gap: '20px', 
          height: 'auto',
        }
     }
    }).mount(window.splide.Extensions);
  });


 
  $('.case-studies').owlCarousel({
    center: true,
    items:1,
    loop:true,
    startPosition:1,
    margin:40,
    stagePadding: 0,
    nav:false,
    dots:true,
    responsive:{
        0:{
          stagePadding: 50,
          margin:20
        },
        480 : {
          stagePadding: 50,
          margin:20
      },
      786 : {
        stagePadding: 250,
    }
    }
});



$('.service-slider').owlCarousel({
  center: true,
  items:1,
  loop:true,
  margin:40,
  nav:false,
  dots:true,
  responsive:{
      600:{
          items:1
      }
  }
});


$('.mobile-dev').owlCarousel({
  center: true,
  items:3,
  loop:true,
  autoplay:true,
autoplayTimeout:3000,
  margin:40,
  nav:false,
  dots:true,
  responsive:{
      600:{
          items:1
      }
  }
});



$('.industry-slider').owlCarousel({
  center: true,
  items:1,
  loop:true,
  autoplay:true,
autoplayTimeout:3000,
  margin:40,
  nav:false,
  dots:true,
  responsive:{
      600:{
          items:1
      }
  }
});




  $("#tabs").tabs({
  show: { effect: "fade", duration: 400 },   // Show animation
  hide: { effect: "fade", duration: 200 }    // Hide animation
  });



  (function () {
    const wrap = document.getElementById('contactFab');
    const btn = wrap.querySelector('.float-btn');

    let isTouch = matchMedia('(pointer: coarse)').matches;

    if (isTouch) {
      btn.addEventListener('click', function (e) {
        // If not open, open and prevent immediate tel: navigation.
        if (!wrap.classList.contains('open')) {
          e.preventDefault();
          wrap.classList.add('open');
        }
      }, { passive: false });

      // Close when clicking outside
      document.addEventListener('click', function (e) {
        if (!wrap.contains(e.target)) {
          wrap.classList.remove('open');
        }
      });
    }

    // Keyboard: Space/Enter will follow link, Tab focuses which reveals number via CSS
  })();