function initFuturisticCarousel() {
    // Polling mechanism to wait for the element to be injected
    const pollInterval = setInterval(() => {
        const track = document.querySelector(".f-carousel-track");
        const container = document.querySelector(".f-carousel-container");

        // If track found, proceed to initialize
        if (track && container) {
            clearInterval(pollInterval);

            // Check if already initialized to prevent duplicates
            if (track.dataset.carouselInitialized === "true") return;
            track.dataset.carouselInitialized = "true";

            const cards = Array.from(track.children);
            const nextButton = container.querySelector(".f-carousel-button.next");
            const prevButton = container.querySelector(".f-carousel-button.prev");
            const indicators = container.querySelectorAll(".f-indicator");

            if (cards.length === 0) {
                console.error("No carousel cards found");
                return;
            }

            console.log("Carousel elements found:", {
                cards: cards.length,
                nextButton: !!nextButton,
                prevButton: !!prevButton,
                indicators: indicators.length,
                container: !!container
            });

            let currentIndex = 0;
            let cardWidth = 0;
            let cardMargin = 0;
            let cardLeftMargin = 0;
            let isAnimating = false;

            // Debounce function
            function debounce(func, wait, immediate) {
                var timeout;
                return function () {
                    var context = this, args = arguments;
                    var later = function () {
                        timeout = null;
                        if (!immediate) func.apply(context, args);
                    };
                    var callNow = immediate && !timeout;
                    clearTimeout(timeout);
                    timeout = setTimeout(later, wait);
                    if (callNow) func.apply(context, args);
                };
            }

            function updateMetrics() {
                if (cards.length > 0) {
                    const firstCard = cards[0];
                    const cardStyle = window.getComputedStyle(firstCard);
                    cardWidth = firstCard.offsetWidth;
                    cardMargin = parseInt(cardStyle.marginLeft) + parseInt(cardStyle.marginRight);
                    cardLeftMargin = parseInt(cardStyle.marginLeft) || 0;
                }
            }

            function updateCarousel() {
                if (cards.length === 0) {
                    console.warn("No cards to update");
                    return;
                }
                
                // Ensure currentIndex is valid using modulo for infinite loop
                currentIndex = ((currentIndex % cards.length) + cards.length) % cards.length;
                
                console.log("Updating carousel, currentIndex:", currentIndex, "/", cards.length - 1);

                // Update card classes for 3D effect
                cards.forEach((card, index) => {
                    card.classList.remove("is-active", "is-prev", "is-next", "is-far-prev", "is-far-next");
                    
                    if (index === currentIndex) {
                        card.classList.add("is-active");
                    } else if (index === currentIndex - 1 || (currentIndex === 0 && index === cards.length - 1)) {
                        card.classList.add("is-prev");
                    } else if (index === currentIndex + 1 || (currentIndex === cards.length - 1 && index === 0)) {
                        card.classList.add("is-next");
                    } else if (index < currentIndex - 1 || (currentIndex === 0 && index < cards.length - 1)) {
                        card.classList.add("is-far-prev");
                    } else {
                        card.classList.add("is-far-next");
                    }
                });

                // Update indicators
                if (indicators.length > 0) {
                    indicators.forEach((ind, idx) => {
                        ind.classList.toggle("active", idx === currentIndex);
                    });
                }

                // Update track position - precise centering calculation
                if (container && track && cardWidth > 0) {
                    // Get container dimensions
                    const containerRect = container.getBoundingClientRect();
                    const containerWidth = containerRect.width;
                    
                    // Get padding to calculate visible area
                    const containerStyle = window.getComputedStyle(container);
                    const paddingLeft = parseFloat(containerStyle.paddingLeft) || 0;
                    const paddingRight = parseFloat(containerStyle.paddingRight) || 0;
                    
                    // Visible content area (without padding)
                    const visibleWidth = containerWidth - paddingLeft - paddingRight;
                    
                    // Card spacing
                    const cardSpacing = cardWidth + cardMargin;
                    
                    // Calculate where the active card's LEFT edge is in the track
                    // First card starts at cardLeftMargin, each next card is spaced by cardSpacing
                    const activeCardLeftEdge = cardLeftMargin + (currentIndex * cardSpacing);
                    
                    // Calculate where the active card's CENTER is in the track
                    const activeCardCenter = activeCardLeftEdge + (cardWidth / 2);
                    
                    // Calculate where we want the card center to be (center of visible area)
                    const desiredCenter = paddingLeft + (visibleWidth / 2);
                    
                    // Calculate translateX to align card center with desired center
                    const translateX = desiredCenter - activeCardCenter;
                    
                    console.log("Track transform - Index:", currentIndex, {
                        containerWidth,
                        visibleWidth,
                        paddingLeft,
                        paddingRight,
                        activeCardLeftEdge,
                        activeCardCenter,
                        desiredCenter,
                        translateX
                    });
                    
                    // Force update the transform
                    track.style.transform = `translateX(${translateX}px)`;
                    track.style.transition = "transform 0.75s cubic-bezier(0.21, 0.61, 0.35, 1)";
                    
                    // Force a reflow to ensure the transform is applied
                    track.offsetHeight;
                }
            }

            // Move to a specific slide with loop support
            function moveToSlide(targetIndex) {
                if (isAnimating) return;
                isAnimating = true;

                // Loop: wrap around if out of bounds
                if (targetIndex < 0) {
                    targetIndex = cards.length - 1;
                } else if (targetIndex >= cards.length) {
                    targetIndex = 0;
                }

                currentIndex = targetIndex;
                updateCarousel();

                setTimeout(() => {
                    isAnimating = false;
                }, 600);
            }

            function goToNext() {
                console.log("Next button clicked, currentIndex:", currentIndex);
                // Loop: when at last card, go to first card
                if (currentIndex < cards.length - 1) {
                    moveToSlide(currentIndex + 1);
                } else {
                    // Loop to first card
                    moveToSlide(0);
                }
            }

            function goToPrev() {
                console.log("Prev button clicked, currentIndex:", currentIndex);
                // Loop: when at first card, go to last card
                if (currentIndex > 0) {
                    moveToSlide(currentIndex - 1);
                } else {
                    // Loop to last card
                    moveToSlide(cards.length - 1);
                }
            }

            // Attach event listeners
            if (nextButton) {
                const nextBtnClone = nextButton.cloneNode(true);
                nextButton.parentNode.replaceChild(nextBtnClone, nextButton);
                
                nextBtnClone.addEventListener("click", function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    goToNext();
                }, false);
                
                console.log("Next button event listener attached");
            } else {
                console.error("Next button not found!");
            }

            if (prevButton) {
                const prevBtnClone = prevButton.cloneNode(true);
                prevButton.parentNode.replaceChild(prevBtnClone, prevButton);
                
                prevBtnClone.addEventListener("click", function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    goToPrev();
                }, false);
                
                console.log("Prev button event listener attached");
            } else {
                console.error("Prev button not found!");
            }

            if (indicators.length > 0) {
                indicators.forEach((ind, idx) => {
                    ind.addEventListener("click", () => moveToSlide(idx));
                    ind.onclick = null;
                });
            }

            // Handle window resize
            window.addEventListener("resize", debounce(() => {
                updateMetrics();
                updateCarousel();
            }, 250));

            // Initialize
            updateMetrics();
            updateCarousel();

            // Small delay to ensure DOM is ready
            setTimeout(() => {
                updateMetrics();
                updateCarousel();
            }, 100);

            console.log("Futuristic Carousel Initialized Successfully", {
                cardsCount: cards.length,
                cardWidth: cardWidth,
                cardMargin: cardMargin
            });
        }
    }, 100); // Check every 100ms

    // Stop polling after 10 seconds to avoid memory leaks
    setTimeout(() => {
        clearInterval(pollInterval);
        console.log("Futuristic Carousel Polling Stopped");
    }, 10000);
}

// Expose to window to allow calling from injected HTML
window.initFuturisticCarousel = initFuturisticCarousel;
