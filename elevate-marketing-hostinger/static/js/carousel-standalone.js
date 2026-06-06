// Standalone Carousel - No React dependencies
(function() {
    'use strict';

    let carouselInitialized = false;
    let observer = null;
    
    // #region agent log
    // Check if debug server is available and fail silently
    const DEBUG_SERVER_URL = 'http://127.0.0.1:7242/ingest/0e14481a-ba09-4bc8-b239-04fceddaf4da';
    let debugServerAvailable = null; // null = not checked yet, true/false = checked
    let debugCheckAttempted = false;
    
    function safeDebugLog(payload) {
        // On first call, try to detect if server is available
        if (!debugCheckAttempted) {
            debugCheckAttempted = true;
            // Try one request - if it fails, mark as unavailable
            fetch(DEBUG_SERVER_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({...payload, message: 'Server check'}),
                mode: 'no-cors' // Prevent CORS errors from showing in console
            }).then(() => {
                debugServerAvailable = true;
            }).catch(() => {
                debugServerAvailable = false;
            });
        }
        
        // If we know server is unavailable, skip all subsequent calls
        if (debugServerAvailable === false) {
            return;
        }
        
        // Try to send log, but fail completely silently
        fetch(DEBUG_SERVER_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            mode: 'no-cors' // Prevent CORS errors from showing in console
        }).catch(() => {
            // Silently mark as unavailable for future calls
            debugServerAvailable = false;
        });
    }
    // #endregion

    function initCarousel() {
        // Prevent multiple initializations
        if (carouselInitialized) {
            return true; // Already initialized
        }

        const container = document.querySelector('.f-carousel-container');
        const track = document.querySelector('.f-carousel-track');
        
        if (!container || !track) {
            return false; // Return false to indicate failure
        }

        // Mark as initialized to prevent duplicate initialization
        carouselInitialized = true;
        
        // Disconnect observer if it exists
        if (observer) {
            observer.disconnect();
            observer = null;
        }

        const cards = Array.from(track.children);
        const nextButton = container.querySelector('.f-carousel-button.next');
        const prevButton = container.querySelector('.f-carousel-button.prev');
        const indicatorsContainer = container.querySelector('.f-carousel-indicators');

        if (cards.length === 0) {
            console.error('No cards found');
            return;
        }

        // Dynamically create indicators based on number of cards
        if (indicatorsContainer) {
            // Clear existing indicators
            indicatorsContainer.innerHTML = '';
            
            // Create indicators for each card
            for (let i = 0; i < cards.length; i++) {
                const indicator = document.createElement('div');
                indicator.className = 'f-indicator';
                if (i === 0) {
                    indicator.classList.add('active');
                }
                indicatorsContainer.appendChild(indicator);
            }
        }

        const indicators = container.querySelectorAll('.f-indicator');

        // Verify we have cards
        console.log('Carousel initialized with', cards.length, 'cards');
        console.log('Generated', indicators.length, 'indicators');

        let currentIndex = 0;
        let cardWidth = 0;
        let cardMargin = 0;
        let isAnimating = false;

        // Get card dimensions
        function updateMetrics() {
            if (cards.length > 0) {
                const firstCard = cards[0];
                const style = window.getComputedStyle(firstCard);
                cardWidth = firstCard.offsetWidth;
                cardMargin = parseFloat(style.marginLeft) + parseFloat(style.marginRight);
            }
        }

        // Update carousel position and classes
        function updateCarousel() {
            if (cards.length === 0) return;

            // Update card classes
            cards.forEach((card, index) => {
                card.classList.remove('is-active', 'is-prev', 'is-next', 'is-far-prev', 'is-far-next');
                
                if (index === currentIndex) {
                    card.classList.add('is-active');
                } else if (index === currentIndex - 1 || (currentIndex === 0 && index === cards.length - 1)) {
                    card.classList.add('is-prev');
                } else if (index === currentIndex + 1 || (currentIndex === cards.length - 1 && index === 0)) {
                    card.classList.add('is-next');
                } else if (index < currentIndex - 1 || (currentIndex === 0 && index < cards.length - 1)) {
                    card.classList.add('is-far-prev');
                } else {
                    card.classList.add('is-far-next');
                }
            });

            // Update indicators - they should always match cards count since they're generated dynamically
            indicators.forEach((ind, idx) => {
                ind.classList.toggle('active', idx === currentIndex);
            });

            // Update track position - CENTER THE ACTIVE CARD (Fixed calculation)
            if (cardWidth > 0) {
                // #region agent log
                safeDebugLog({location:'carousel-standalone.js:95',message:'updateCarousel: START',data:{currentIndex,cardWidth,cardMargin},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'ALL'});
                // #endregion
                
                const containerWidth = container.offsetWidth;
                const containerStyle = window.getComputedStyle(container);
                const paddingLeft = parseFloat(containerStyle.paddingLeft) || 0;
                const paddingRight = parseFloat(containerStyle.paddingRight) || 0;
                const visibleWidth = containerWidth - paddingLeft - paddingRight;
                
                // #region agent log
                safeDebugLog({location:'carousel-standalone.js:103',message:'Container dimensions',data:{containerWidth,paddingLeft,paddingRight,visibleWidth},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'});
                // #endregion
                
                // Card spacing calculation
                const cardSpacing = cardWidth + cardMargin;
                
                // #region agent log
                safeDebugLog({location:'carousel-standalone.js:108',message:'Card spacing calculation',data:{cardSpacing,cardWidth,cardMargin},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'});
                // #endregion
                
                // Get the first card's left margin
                const firstCardStyle = window.getComputedStyle(cards[0]);
                const firstCardLeft = parseFloat(firstCardStyle.marginLeft) || 0;
                
                // #region agent log
                safeDebugLog({location:'carousel-standalone.js:113',message:'First card margin',data:{firstCardLeft},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'});
                // #endregion
                
                // Calculate where the active card's LEFT EDGE is in the track
                // Track starts at 0, first card starts at firstCardLeft
                const activeCardLeftEdge = firstCardLeft + (currentIndex * cardSpacing);
                
                // Calculate where the active card's CENTER is in the track
                const activeCardCenter = activeCardLeftEdge + (cardWidth / 2);
                
                // #region agent log
                safeDebugLog({location:'carousel-standalone.js:120',message:'Active card position in track',data:{activeCardLeftEdge,activeCardCenter,currentIndex},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'});
                // #endregion
                
                // Calculate where we want the card center to be (center of visible container)
                const containerCenter = paddingLeft + (visibleWidth / 2);
                
                // #region agent log
                safeDebugLog({location:'carousel-standalone.js:125',message:'Container center calculation',data:{containerCenter,paddingLeft,visibleWidth},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'});
                // #endregion
                
                // Calculate translateX: move track so card center aligns with container center
                // INVERTED: The calculation was backwards - fixing it now
                // We need: activeCardCenter + translateX = containerCenter
                // Therefore: translateX = containerCenter - activeCardCenter
                // BUT the direction was wrong, so we invert it:
                const translateX = activeCardCenter - containerCenter;
                
                // #region agent log
                safeDebugLog({location:'carousel-standalone.js:131',message:'TranslateX calculation (INVERTED)',data:{translateX,containerCenter,activeCardCenter,formula:'activeCardCenter - containerCenter'},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix',hypothesisId:'A'});
                // #endregion
                
                // #region agent log
                safeDebugLog({location:'carousel-standalone.js:134',message:'Applying transform',data:{translateX,currentIndex,isLastCard:currentIndex===cards.length-1,isFirstCard:currentIndex===0},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'});
                // #endregion
                
                track.style.transform = `translateX(${translateX}px)`;
                track.style.transition = 'transform 0.75s cubic-bezier(0.21, 0.61, 0.35, 1)';
                
                // #region agent log - Verify actual position after transform
                setTimeout(() => {
                    const trackRect = track.getBoundingClientRect();
                    const activeCardRect = cards[currentIndex].getBoundingClientRect();
                    const containerRect = container.getBoundingClientRect();
                    const activeCardScreenCenter = activeCardRect.left + (activeCardRect.width / 2);
                    const containerScreenCenter = containerRect.left + (containerRect.width / 2);
                    const offsetFromCenter = activeCardScreenCenter - containerScreenCenter;
                    
                    safeDebugLog({location:'carousel-standalone.js:138',message:'Actual position after transform',data:{currentIndex,translateX,activeCardScreenCenter,containerScreenCenter,offsetFromCenter,activeCardRectLeft:activeCardRect.left,containerRectLeft:containerRect.left},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'});
                }, 100);
                // #endregion
            }
        }

        // Move to specific slide - with proper loop
        function moveToSlide(index) {
            // #region agent log
            safeDebugLog({location:'carousel-standalone.js:148',message:'moveToSlide: START',data:{targetIndex:index,currentIndex,isAnimating,totalCards:cards.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'});
            // #endregion
            if (isAnimating) {
                console.log('Animation in progress, ignoring');
                return;
            }
            
            // Ensure index is valid and loop properly
            const originalIndex = index;
            if (index < 0) {
                index = cards.length - 1;
                console.log('Loop: negative index, wrapping to last card', index);
            } else if (index >= cards.length) {
                index = 0;
                console.log('Loop: index beyond range, wrapping to first card', index);
            }
            
            // #region agent log
            safeDebugLog({location:'carousel-standalone.js:161',message:'moveToSlide: index validated',data:{originalIndex,finalIndex:index,wasWrapped:originalIndex!==index},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'});
            // #endregion
            
            isAnimating = true;
            currentIndex = index;
            updateCarousel();
            
            setTimeout(() => {
                isAnimating = false;
            }, 600);
        }

        // Next button - with loop
        function goToNext() {
            // #region agent log
            safeDebugLog({location:'carousel-standalone.js:159',message:'goToNext: START',data:{currentIndex,totalCards:cards.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'});
            // #endregion
            console.log('Next clicked - currentIndex:', currentIndex, 'total cards:', cards.length);
            const nextIndex = (currentIndex + 1) % cards.length;
            // #region agent log
            safeDebugLog({location:'carousel-standalone.js:163',message:'goToNext: calculated nextIndex',data:{nextIndex,isLoop:currentIndex===cards.length-1},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'});
            // #endregion
            console.log('Moving to index:', nextIndex, '(LOOP:', currentIndex === cards.length - 1 ? 'Last to First' : 'Normal', ')');
            moveToSlide(nextIndex);
        }

        // Prev button - with loop
        function goToPrev() {
            // #region agent log
            safeDebugLog({location:'carousel-standalone.js:170',message:'goToPrev: START',data:{currentIndex,totalCards:cards.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'});
            // #endregion
            console.log('Prev clicked - currentIndex:', currentIndex, 'total cards:', cards.length);
            const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
            // #region agent log
            safeDebugLog({location:'carousel-standalone.js:174',message:'goToPrev: calculated prevIndex',data:{prevIndex,isLoop:currentIndex===0},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'});
            // #endregion
            console.log('Moving to index:', prevIndex, '(LOOP:', currentIndex === 0 ? 'First to Last' : 'Normal', ')');
            moveToSlide(prevIndex);
        }

        // Event listeners
        if (nextButton) {
            nextButton.addEventListener('click', (e) => {
                e.preventDefault();
                goToNext();
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', (e) => {
                e.preventDefault();
                goToPrev();
            });
        }

        // Event listeners for indicators - they always match cards count
        indicators.forEach((ind, idx) => {
            ind.addEventListener('click', () => {
                console.log('Indicator', idx, 'clicked - moving to card', idx);
                moveToSlide(idx);
            });
        });

        // Resize handler
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                updateMetrics();
                updateCarousel();
            }, 250);
        });

        // Initialize
        updateMetrics();
        updateCarousel();
        
        // Re-initialize after a short delay to ensure DOM is ready
        setTimeout(() => {
            updateMetrics();
            updateCarousel();
        }, 100);
        
        return true; // Return true to indicate success
    }

    // Function to start watching for carousel elements
    function startWatching() {
        // Try to initialize immediately
        if (initCarousel()) {
            return; // Successfully initialized
        }

        // If not found, set up MutationObserver to watch for when elements are added
        if (!observer && typeof MutationObserver !== 'undefined') {
            observer = new MutationObserver(function(mutations) {
                // Check if carousel elements have been added
                if (!carouselInitialized && initCarousel()) {
                    // Successfully initialized, observer will be disconnected in initCarousel
                }
            });

            // Start observing the document body for changes
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        }
    }

    // Start initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startWatching);
    } else {
        startWatching();
    }

    // Also try after delays in case content is injected dynamically
    setTimeout(startWatching, 500);
    setTimeout(startWatching, 1000);
    setTimeout(startWatching, 2000);
})();

