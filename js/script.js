document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    const currentSlideElement = document.getElementById('current-slide');
    const totalSlidesElement = document.getElementById('total-slides');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const quickNavBtns = document.querySelectorAll('.quick-nav-btn');
    
    let currentSlide = 0;
    
    // Initialize
    totalSlidesElement.textContent = totalSlides;
    updateSlideIndicator();
    
    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active', 'previous');
        });
        
        // Show the selected slide
        slides[index].classList.add('active');
        
        // Update current slide index
        currentSlide = index;
        updateSlideIndicator();
    }
    
    // Function to update slide indicator
    function updateSlideIndicator() {
        currentSlideElement.textContent = currentSlide + 1;
    }
    
    // Next slide
    function nextSlide() {
        let nextIndex = currentSlide + 1;
        if (nextIndex >= totalSlides) nextIndex = 0;
        showSlide(nextIndex);
    }
    
    // Previous slide
    function prevSlide() {
        let prevIndex = currentSlide - 1;
        if (prevIndex < 0) prevIndex = totalSlides - 1;
        showSlide(prevIndex);
    }
    
    // Event listeners for navigation buttons
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Event listeners for quick navigation
    quickNavBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide')) - 1;
            showSlide(slideIndex);
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });
    
    // Touch swipe support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const minSwipeDistance = 50;
        
        if (touchEndX < touchStartX && touchStartX - touchEndX > minSwipeDistance) {
            nextSlide();
        }
        
        if (touchEndX > touchStartX && touchEndX - touchStartX > minSwipeDistance) {
            prevSlide();
        }
    }
});