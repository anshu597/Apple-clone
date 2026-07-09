document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Navigation Mobile Toggle ---
  const header = document.querySelector('header');
  const menuToggle = document.querySelector('.menu-toggle');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      header.classList.toggle('menu-active');
      document.body.classList.toggle('no-scroll');
    });
  }

  // Close mobile menu on clicking any links
  const mobileLinks = document.querySelectorAll('.nav-links-mobile a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      header.classList.remove('menu-active');
      document.body.classList.remove('no-scroll');
    });
  });


  // --- 2. Scroll Animation Observer ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, no need to observe anymore (optional, but makes scrolling clean)
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px' // triggers slightly before entering view
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // --- 3. Interactive Lineup Selector ---
  const tabs = document.querySelectorAll('.compare-tab');
  const views = document.querySelectorAll('.compare-view');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetModel = tab.dataset.model;

      // Update active tab styling
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update active viewport content
      views.forEach(view => {
        if (view.id === `compare-${targetModel}`) {
          view.classList.add('active');
        } else {
          view.classList.remove('active');
        }
      });
    });
  });


  // --- 4. Color Swapping with Details Updates ---
  const colorOptions = document.querySelectorAll('.color-option');
  
  // Data for specification shifts
  const specData = {
    iphone: {
      desert: {
        img: 'assets/iphone16_hero.png',
        camera: '48MP Fusion & Ultra Wide',
        chip: 'A18 Pro chip',
        battery: 'Up to 29 hours video playback',
        casing: 'Desert Titanium'
      },
      natural: {
        img: 'assets/iphone16_hero.png',
        camera: '48MP Fusion & Ultra Wide',
        chip: 'A18 Pro chip',
        battery: 'Up to 29 hours video playback',
        casing: 'Natural Titanium',
        filter: 'grayscale(0.7) brightness(1.1)' // apply slight visual shift
      },
      white: {
        img: 'assets/iphone16_hero.png',
        camera: '48MP Fusion & Ultra Wide',
        chip: 'A18 Pro chip',
        battery: 'Up to 29 hours video playback',
        casing: 'White Titanium',
        filter: 'brightness(1.5) contrast(0.9)'
      },
      black: {
        img: 'assets/iphone16_hero.png',
        camera: '48MP Fusion & Ultra Wide',
        chip: 'A18 Pro chip',
        battery: 'Up to 29 hours video playback',
        casing: 'Black Titanium',
        filter: 'brightness(0.3)'
      }
    },
    watch: {
      titanium: {
        img: 'assets/watch_ultra.png',
        camera: 'Precision Dual-Freq GPS',
        chip: 'S9 SiP with double tap gesture',
        battery: 'Up to 36 hours regular use',
        casing: 'Natural Titanium casing with Alpine Loop',
        filter: 'none'
      },
      black: {
        img: 'assets/watch_ultra.png',
        camera: 'Precision Dual-Freq GPS',
        chip: 'S9 SiP with double tap gesture',
        battery: 'Up to 36 hours regular use',
        casing: 'Satin Black Titanium casing',
        filter: 'brightness(0.3) hue-rotate(180deg)'
      }
    }
  };

  colorOptions.forEach(option => {
    option.addEventListener('click', (e) => {
      const parentView = option.closest('.compare-view');
      const modelKey = parentView.dataset.modelKey; // e.g., 'iphone', 'watch'
      const colorKey = option.dataset.color; // e.g., 'desert', 'natural'

      // Update sibling options active state
      const siblingOptions = parentView.querySelectorAll('.color-option');
      siblingOptions.forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');

      // Sync spec details
      if (specData[modelKey] && specData[modelKey][colorKey]) {
        const data = specData[modelKey][colorKey];
        
        // Update image layout
        const imageElement = parentView.querySelector('.compare-image-side img');
        if (imageElement) {
          imageElement.style.opacity = 0;
          setTimeout(() => {
            imageElement.src = data.img;
            if (data.filter) {
              imageElement.style.filter = data.filter;
            } else {
              imageElement.style.filter = 'none';
            }
            imageElement.style.opacity = 1;
          }, 200);
        }

        // Update Spec Text Content
        const cameraValue = parentView.querySelector('.spec-camera');
        const chipValue = parentView.querySelector('.spec-chip');
        const batteryValue = parentView.querySelector('.spec-battery');
        const casingLabel = parentView.querySelector('.casing-label');

        if (cameraValue) cameraValue.textContent = data.camera;
        if (chipValue) chipValue.textContent = data.chip;
        if (batteryValue) batteryValue.textContent = data.battery;
        if (casingLabel) casingLabel.textContent = data.casing;
      }
    });
  });


  // --- 5. Mouse Radial Glow Coordinates Tracker ---
  const bentoCards = document.querySelectorAll('.glow-card');
  bentoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
});
