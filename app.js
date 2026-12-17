/**
 * BLC AI Client One-Pager : Interaction Logic
 * Smooth anchor navigation, horizontal pipeline carousel controls, and image lightbox modal.
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Smooth Anchor Navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (targetEl.classList.contains('pipeline-carousel-card')) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    });
  });

  // 2. Horizontal Pipeline Carousel Controls (Pace Züri Signature)
  const pipelineCarousel = document.getElementById('pipelineCarousel');
  const carouselPrev = document.getElementById('carouselPrev');
  const carouselNext = document.getElementById('carouselNext');
  let carouselDragDistance = 0;

  if (pipelineCarousel) {
    const cardScrollAmount = 360;

    if (carouselPrev) {
      carouselPrev.addEventListener('click', () => {
        pipelineCarousel.scrollBy({ left: -cardScrollAmount, behavior: 'smooth' });
      });
    }

    if (carouselNext) {
      carouselNext.addEventListener('click', () => {
        pipelineCarousel.scrollBy({ left: cardScrollAmount, behavior: 'smooth' });
      });
    }

    // Scroll wheel navigation: translate mouse wheel into horizontal carousel scrolling
    const carouselWrapper = pipelineCarousel.closest('.pipeline-carousel-wrapper') || pipelineCarousel;
    carouselWrapper.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        if (e.deltaY !== 0) {
          e.preventDefault();
          pipelineCarousel.scrollLeft += e.deltaY * 1.15;
        }
      }
    }, { passive: false });

    // Smooth mouse drag-to-scroll for desktop across cards and text
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    // Prevent default browser ghost dragging of images inside carousel
    pipelineCarousel.querySelectorAll('img').forEach((img) => {
      img.addEventListener('dragstart', (e) => e.preventDefault());
    });

    pipelineCarousel.addEventListener('mousedown', (e) => {
      isDown = true;
      carouselDragDistance = 0;
      pipelineCarousel.classList.add('is-dragging');
      startX = e.pageX - pipelineCarousel.offsetLeft;
      scrollLeft = pipelineCarousel.scrollLeft;
    });

    const stopCarouselDrag = () => {
      if (!isDown) return;
      isDown = false;
      pipelineCarousel.classList.remove('is-dragging');
      setTimeout(() => {
        carouselDragDistance = 0;
      }, 100);
    };

    window.addEventListener('mouseup', stopCarouselDrag);
    pipelineCarousel.addEventListener('mouseleave', stopCarouselDrag);

    pipelineCarousel.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - pipelineCarousel.offsetLeft;
      const walk = (x - startX) * 1.4;
      carouselDragDistance = Math.abs(x - startX);
      pipelineCarousel.scrollLeft = scrollLeft - walk;
    });
  }

  // 3. Pipeline & Case Image Lightbox Modal
  const stepImages = document.querySelectorAll('.pipeline-card-img-wrap img, .case-media-item img');
  if (stepImages.length > 0) {
    let lightbox = document.querySelector('.image-lightbox');
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.className = 'image-lightbox';
      lightbox.innerHTML = `
        <div class="image-lightbox-content">
          <button class="image-lightbox-close" aria-label="Close lightbox">&times;</button>
          <img class="image-lightbox-img" src="" alt="Enlarged pipeline asset preview">
          <p class="image-lightbox-caption"></p>
        </div>
      `;
      document.body.appendChild(lightbox);
    }

    const lightboxImg = lightbox.querySelector('.image-lightbox-img');
    const lightboxCaption = lightbox.querySelector('.image-lightbox-caption');
    const closeBtn = lightbox.querySelector('.image-lightbox-close');

    function openLightbox(src, alt) {
      lightboxImg.src = src;
      lightboxCaption.textContent = alt || '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        lightboxImg.src = '';
      }, 250);
    }

    stepImages.forEach((img) => {
      img.addEventListener('click', (e) => {
        if (carouselDragDistance > 6) {
          e.preventDefault();
          return;
        }
        openLightbox(img.src, img.alt);
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

});
