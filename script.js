document.addEventListener('DOMContentLoaded', () => {

  /* ==========================
      MOBILE NAV
  ========================== */

  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }


  /* ==========================
      DROPDOWN MOBILE
  ========================== */

  document.querySelectorAll(
    '.site-nav .nav-list > li > a.nav-link'
  ).forEach(link => {

    link.addEventListener('click', (e) => {

      const parentLi = link.closest('.dropdown');
      const isMobile = window.innerWidth <= 860;

      if (parentLi && isMobile) {
        if (
        link.getAttribute('href') !== '#' &&
        !link.getAttribute('href').startsWith('#')
    ) {
        return;
    }
        e.preventDefault();
        parentLi.classList.toggle('open');
        return;
      }

      siteNav.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');

    });

  });


  /* ==========================
      TYPING EFFECT
  ========================== */

  const roles = [
    'Poster Designer',
    'Album Cover Artist',
    'Image Manipulator',
    'Visual Storyteller'
  ];

  const typedEl = document.getElementById('typedRole');

  if (typedEl) {

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {

      const word = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        typedEl.textContent = word.slice(0, charIndex);

        if (charIndex === word.length) {
          deleting = true;
          setTimeout(tick, 1400);
          return;
        }

      } else {
        charIndex--;
        typedEl.textContent = word.slice(0, charIndex);

        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(tick, deleting ? 40 : 70);
    };

    tick();
  }


  /* ==========================
      CLICK SOUND
  ========================== */

  document.addEventListener('click', (e) => {

    const clickable = e.target.closest(
      'a, button, .btn, .nav-link, .proof-card'
    );

    if (clickable) {

      const clickSound = new Audio('./sounds/click.mp3');
      clickSound.volume = 0.15;

      clickSound.play().catch(() => {});

    }

  });
    const designs = [
        // Posters
        {
          id: 1,
          title: "Monsters Club(2011)",
          category: "posters",
          image: "../designs/posters/MC_Design.jpg",
          alt: "Monsters Club movie poster design"
        },
        {
          id: 2,
          title: "Blue Spring(2002)",
          category: "posters",
          image: "../designs/posters/BS_Design.png",
          alt: "Blue Spring movie poster design"
        },
        {
          id: 3,
          title: "Requiem for a Dream(2000)",
          category: "posters",
          image: "../designs/posters/RFAD_Design.png",
          alt: "Requiem for a Dream movie poster design"
        },
        {
          id: 4,
          title: "La Haine(1995)",
          category: "posters",
          image: "../designs/posters/LH_Design.png",
          alt: "La Haine movie poster design"
        },
        {
          id: 5,
          title: "P0P",
          category: "posters",
          image: "../designs/posters/POP_Design.jpg",
          alt: "P0P concept poster design"
        },
        {
          id: 6,
          title: "Pain Blur",
          category: "posters",
          image: "../designs/posters/MB_Design.png",
          alt: "Pain blur concept poster design"
        },
        {
          id: 7,
          title: "Imperfections(Concept design)",
          category: "album-covers",
          image: "../designs/covers/Imperfect_Cover.jpg",
          alt: "Imperfections concept cover art design"
        },
        {
          id: 8,
          title: "Stunt 4 Life",
          category: "album-covers",
          image: "../designs/covers/EzXpretti_Cover.jpg",
          alt: "Ezcodylee album concept design"
        },
        {
          id: 9,
          title: "Environment(Concept design)",
          category: "album-covers",
          image: "../designs/covers/Environment_Cover.jpg",
          alt: "Environment concept cover art design"
        },
        {
          id: 10,
          title: "Flower Boy Siege",
          category: "album-covers",
          image: "../designs/covers/Siege_Cover.jpg",
          alt: "Flower boy Siege album concept design"
        },
        {
          id: 11,
          title: "Eric Reprid",
          category: "tshirt",
          image: "../designs/tshirt/EricR_tshirt.png",
          alt: "Eric reprid tshirt design"
        },
        {
          id: 12,
          title: "Eric Reprid tshirt Mockup",
          category: "tshirt",
          image: "../designs/tshirt/EricR_tshirt_MP.png",
          alt: "Eric Reprid tshirt design Mockup"
        },
        {
          id: 13,
          title: "Slayr",
          category: "tshirt",
          image: "../designs/tshirt/Slayr_tshirt.png",
          alt: "Slayr tshirt design Mockup"
        },
        {
          id: 14,
          title: "Slayr tshirt Mockup",
          category: "tshirt",
          image: "../designs/tshirt/Slayr_tshirt_MP.png",
          alt: "Slayr tshirt design Mockup"
        },
        {
          id: 15,
          title: "Nick Drake",
          category: "tshirt",
          image: "../designs/tshirt/ND_tshirt.png",
          alt: "Nick Drake tshirt design"
        },
        {
          id: 16,
          title: "Nick Drake tshirt Mockup",
          category: "tshirt",
          image: "../designs/tshirt/ND_tshirt_MP.jpg",
          alt: "Nick Drake tshirt design Mockup"
        },
        {
          id: 17,
          title: "Wishlane",
          category: "tshirt",
          image: "../designs/tshirt/WishLane_tshirt.png",
          alt: "Wishlane tshirt design"
        },
        {
          id: 18,
          title: "Wishlane tshirt Mockup",
          category: "tshirt",
          image: "../designs/tshirt/WishLane_tshirt_MP.png",
          alt: "Wishlane tshirt design Mockup"
        },
      ];

      let currentLightboxIndex = 0;
      let filteredDesigns = designs;
      renderDesigns(filteredDesigns);
      /* ==========================
          RENDER DESIGNS GRID
      ========================== */

      function renderDesigns(items) {
        const grid = document.getElementById('designsGrid');
        grid.innerHTML = '';

        if (items.length === 0) {
          grid.innerHTML = `
            <div style="grid-column: 1 / -1;">
              <div class="empty-state">
                <div class="empty-state-icon"><i class="fa-solid fa-image"></i></div>
                <p class="empty-state-text">No designs in this category yet.</p>
              </div>
            </div>
          `;
          return;
        }

        items.forEach((design, index) => {
          const card = document.createElement('div');
          card.className = 'design-card';
          card.innerHTML = `
            <img src="${design.image}" alt="${design.alt}" class="design-image">
            <div class="design-overlay">
              <h3 class="design-title">${design.title}</h3>
              <p class="design-category">${design.category.replace('-', ' ')}</p>
            </div>
          `;

          card.addEventListener('click', () => {
            openLightbox(items, index);
          });

          grid.appendChild(card);
        });
      }

      /* ==========================
          FILTER DESIGNS
      ========================== */

      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
          e.target.classList.add('active');

          const filter = e.target.dataset.filter;

          if (filter === 'all') {
            filteredDesigns = designs;
          } else {
            filteredDesigns = designs.filter(design => design.category === filter);
          }

          renderDesigns(filteredDesigns);
        });
      });

      /* ==========================
          LIGHTBOX
      ========================== */

      const lightbox = document.getElementById('lightbox');
      const lightboxImage = document.getElementById('lightboxImage');
      const lightboxTitle = document.getElementById('lightboxTitle');
      const lightboxCategory = document.getElementById('lightboxCategory');
      const lightboxClose = document.getElementById('lightboxClose');
      const lightboxNext = document.getElementById('lightboxNext');
      const lightboxPrev = document.getElementById('lightboxPrev');

      function openLightbox(items, index) {
        currentLightboxIndex = index;
        filteredDesigns = items;
        displayLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }

      function displayLightboxImage() {
        const design = filteredDesigns[currentLightboxIndex];
        lightboxImage.src = design.image;
        lightboxImage.alt = design.alt;
        lightboxTitle.textContent = design.title;
        lightboxCategory.textContent = design.category.replace('-', ' ');
      }

      function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
      }

      lightboxClose.addEventListener('click', closeLightbox);

      lightboxNext.addEventListener('click', () => {
        currentLightboxIndex = (currentLightboxIndex + 1) % filteredDesigns.length;
        displayLightboxImage();
      });

      lightboxPrev.addEventListener('click', () => {
        currentLightboxIndex = (currentLightboxIndex - 1 + filteredDesigns.length) % filteredDesigns.length;
        displayLightboxImage();
      });

      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
          closeLightbox();
        }
      });

      // Keyboard navigation
      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'ArrowRight') {
          lightboxNext.click();
        } else if (e.key === 'ArrowLeft') {
          lightboxPrev.click();
        } else if (e.key === 'Escape') {
          closeLightbox();
        }
      });

}); 