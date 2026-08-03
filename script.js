document.addEventListener("DOMContentLoaded", () => {
  const galleryItems = document.querySelectorAll(".gallery-item");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const imageGrid = document.getElementById("imageGrid");
  const prevSlideBtn = document.getElementById("prevSlide");
  const nextSlideBtn = document.getElementById("nextSlide");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.querySelector(".close-btn");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  let visibleItems = [];
  let slideIndex = 0;
  let lightboxIndex = 0;

  // 1. Calculate how many photos fit per slide viewport
  function getVisibleCount() {
    if (window.innerWidth <= 550) return 1;
    if (window.innerWidth <= 850) return 2;
    return 3;
  }

  function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(
      (item) => !item.classList.contains("hide")
    );
    slideIndex = 0;
    updateCarouselPosition();
  }

  // 2. Shift horizontal row using translate3d
  function updateCarouselPosition() {
    const itemsPerView = getVisibleCount();
    const maxIndex = Math.max(0, visibleItems.length - itemsPerView);

    // Keep slideIndex bounded
    if (slideIndex > maxIndex) slideIndex = maxIndex;
    if (slideIndex < 0) slideIndex = 0;

    // Calculate percentage shift based on current card width + gap ratio
    const gap = 20; // px
    const containerWidth = imageGrid.parentElement.offsetWidth;
    const shiftAmount = slideIndex * ((containerWidth + gap) / itemsPerView);

    imageGrid.style.transform = `translateX(-${shiftAmount}px)`;

    // Enable / Disable slider arrow buttons
    prevSlideBtn.disabled = slideIndex === 0;
    nextSlideBtn.disabled = slideIndex >= maxIndex || visibleItems.length <= itemsPerView;
  }

  // Next / Previous Carousel Buttons
  nextSlideBtn.addEventListener("click", () => {
    slideIndex++;
    updateCarouselPosition();
  });

  prevSlideBtn.addEventListener("click", () => {
    slideIndex--;
    updateCarouselPosition();
  });

  // Re-calculate on screen resize
  window.addEventListener("resize", updateCarouselPosition);

  // 3. Category Filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");

      const category = btn.dataset.category;

      galleryItems.forEach((item) => {
        if (category === "all" || item.dataset.category === category) {
          item.classList.remove("hide");
        } else {
          item.classList.add("hide");
        }
      });

      updateVisibleItems();
    });
  });

  // Initial call
  updateVisibleItems();

  // 4. Lightbox Implementation
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      lightboxIndex = visibleItems.indexOf(item);
      showLightboxImage(lightboxIndex);
      lightbox.classList.add("active");
    });
  });

  function showLightboxImage(index) {
    const targetItem = visibleItems[index];
    const imgElement = targetItem.querySelector("img");
    const captionText = targetItem.querySelector(".overlay span").textContent;

    lightboxImg.src = imgElement.src;
    lightboxCaption.textContent = captionText;
  }

  prevBtn.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
    showLightboxImage(lightboxIndex);
  });

  nextBtn.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % visibleItems.length;
    showLightboxImage(lightboxIndex);
  });

  closeBtn.addEventListener("click", () => lightbox.classList.remove("active"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("active");
  });
});