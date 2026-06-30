// Create custom.js
jQuery(document).ready(function($) {
    // Typewriter effect for services rotation
    function initServiceRotation() {
const services = [
  "Legal SEO",
  "Backlinks",
  "Guest Posts",
  "Real Traffic",
  "Rankings"
];
        const element = $('.rotating-services');
        
        let currentIndex = 0;
        
        function typeService() {
            const service = services[currentIndex];
            
            // Clear current text
            gsap.to(element, {
                text: "",
                duration: 0.5,
                ease: "power2.inOut",
                onComplete: () => {
                    // Type new service
                    gsap.to(element, {
                        text: service,
                        duration: 1.5,
                        ease: "power2.out",
                        delay: 0.3,
                        onComplete: () => {
                            // Hold for 2 seconds, then delete
                            setTimeout(() => {
                                gsap.to(element, {
                                    text: "",
                                    duration: 0.5,
                                    ease: "power2.in",
                                    onComplete: () => {
                                        // Move to next service
                                        currentIndex = (currentIndex + 1) % services.length;
                                        setTimeout(typeService, 300);
                                    }
                                });
                            }, 2000);
                        }
                    });
                }
            });
        }
        
        // Start the cycle
        typeService();
    }
    
    // Animate heading entrance
    function animateHeading() {
        const tl = gsap.timeline();
        
        tl.from('.animated-heading', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: "power3.out"
        })
        .from('.gradient-text', {
            duration: 0.8,
            scale: 0.8,
            opacity: 0,
            ease: "back.out(1.7)"
        }, "-=0.5")
        .from('.highlight', {
            duration: 1,
            x: -30,
            opacity: 0,
            ease: "power3.out"
        }, "-=0.3");
        
        // Start service rotation after heading animation
        tl.call(initServiceRotation);
    }
    
    // Initialize when page loads
    if ($('.rotating-services').length && typeof gsap !== 'undefined') {
        animateHeading();
    }
});



 $(document).ready(function () {
        // Initialize Services Carousel
        var servicesOwl = $('#services_owl_carousel').owlCarousel({
            loop: true,
            margin: 20,
            nav: true,
            navContainer: '.services_carousel_nav_container',
            navText: [

                '<button class="owl-prev" title="Previous"> <div class="arrow-wrapper"> <div class="arrow"></div> </div> </button>',
                '<button class="owl-next" title="Next"> <div class="arrow-wrapper"> <div class="arrow"></div> </div> </button>'


            ],
            dots: true,
            autoplay: true,
            autoplayTimeout: 4000,
            autoplayHoverPause: true,
            smartSpeed: 600,
            dragEndSpeed: 600,
            mouseDrag: true,
            touchDrag: true,
            pullDrag: true,
            freeDrag: false,
            stagePadding: 10,
            responsive: {
                0: {
                    items: 1,
                    stagePadding: 20,
                    nav: true,
                    dots: true
                },
                576: {
                    items: 2,
                    nav: true,
                    dots: true
                },
                768: {
                    items: 3,
                    nav: true,
                    dots: true
                },
                992: {
                    items: 4,
                    nav: true,
                    dots: true
                },
                1200: {
                    items: 5,
                    nav: true,
                    dots: true
                }
            },
            onInitialized: fixServiceCardHeight,
            onResized: fixServiceCardHeight,
            onRefreshed: fixServiceCardHeight
        });

        // Fix height of service cards
        function fixServiceCardHeight(event) {
            var maxHeight = 0;
            var items = event.target.querySelectorAll('.service_card_item');



            setTimeout(function () {
                items.forEach(function (item) {
                    if (item.offsetHeight > maxHeight) {
                        maxHeight = item.offsetHeight;
                    }
                });


            }, 100);
        }

        // Handle drag events
        $('.our_services_provide_carousel').on('drag.owl.carousel', function (event) {
            $(this).find('.owl-stage').css('cursor', 'grabbing');
        }).on('dragged.owl.carousel', function (event) {
            $(this).find('.owl-stage').css('cursor', 'grab');
        });

        // Fix for Bootstrap modal conflicts
        $(document).on('shown.bs.modal', function () {
            servicesOwl.trigger('refresh.owl.carousel');
        });
    });

    // Add this to your theme's main JavaScript file or in a script tag
document.addEventListener('DOMContentLoaded', function() {
    // Mobile dropdown toggle
    const mobileMenuItems = document.querySelectorAll('.mobile-menu .menu-item-has-children, .mobile-menu .page_item_has_children');
    
    mobileMenuItems.forEach(item => {
        const link = item.querySelector('a');
        const subMenu = item.querySelector('.sub-menu, .children');
        
        if (subMenu) {
            // Create toggle button
            const toggle = document.createElement('button');
            toggle.className = 'menu-toggle';
            toggle.setAttribute('aria-expanded', 'false');
            
            // Insert toggle button
            link.insertAdjacentElement('afterend', toggle);
            
            // Toggle dropdown on click
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const isExpanded = this.getAttribute('aria-expanded') === 'true';
                this.setAttribute('aria-expanded', !isExpanded);
                subMenu.style.display = isExpanded ? 'none' : 'block';
                item.classList.toggle('menu-open');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function(e) {
                if (!item.contains(e.target)) {
                    toggle.setAttribute('aria-expanded', 'false');
                    subMenu.style.display = 'none';
                    item.classList.remove('menu-open');
                }
            });
        }
    });
    
    // Close mobile menu when clicking on a link
    const mobileLinks = document.querySelectorAll('.mobile-menu a[href]');
    const burgerToggle = document.getElementById('burger-toggle');
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (burgerToggle && window.innerWidth <= 768) {
                burgerToggle.checked = false;
            }
        });
    });
});



  // ===== FAQ TOGGLE =====
function toggleFAQ(element) {
  const item = element.closest('.faq-item');
  const isActive = item.classList.contains('active');

  // Close all other items
  document.querySelectorAll('.faq-item').forEach(function(el) {
    if (el !== item) {
      el.classList.remove('active');
    }
  });

  // Toggle current item
  if (isActive) {
    item.classList.remove('active');
  } else {
    item.classList.add('active');
  }
}





// Menu setup Area
// Mobile Menu Toggle with Animated Burger
document.addEventListener('DOMContentLoaded', function() {
    const burgerToggle = document.getElementById('burger-toggle');
    const mobileClose = document.querySelector('.mobile-menu-close');
    const mobileNav = document.querySelector('.mobile-navigation');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const header = document.querySelector('.site-header');
    
    // Scroll effect for header
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Initialize scroll effect on page load
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }
    
    // Burger toggle functionality
    if (burgerToggle && mobileNav) {
        // Open mobile menu when burger is checked
        burgerToggle.addEventListener('change', function() {
            if (this.checked) {
                mobileNav.classList.add('active');
                overlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            } else {
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close mobile menu when clicking close button
        if (mobileClose) {
            mobileClose.addEventListener('click', function() {
                burgerToggle.checked = false;
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        
        // Close menu when clicking overlay
        overlay.addEventListener('click', function() {
            burgerToggle.checked = false;
            mobileNav.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        // Close menu when clicking on mobile menu links
        const mobileLinks = document.querySelectorAll('.mobile-menu a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                burgerToggle.checked = false;
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                burgerToggle.checked = false;
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking outside on mobile
        document.addEventListener('click', function(e) {
            if (mobileNav.classList.contains('active') && 
                !mobileNav.contains(e.target) && 
                !e.target.closest('.burger-menu-toggle')) {
                burgerToggle.checked = false;
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});






document.addEventListener('DOMContentLoaded', function() {
    const words = document.querySelectorAll('.changing-word');
    let currentIndex = 0;
    
    function rotateWords() {
        // Remove active class from current word
        words[currentIndex].classList.remove('active');
        
        // Move to next word
        currentIndex = (currentIndex + 1) % words.length;
        
        // Add active class to new word
        words[currentIndex].classList.add('active');
    }
    
    // Change word every 3 seconds
    setInterval(rotateWords, 3000);
});



// timeline box code
    (function ($) {
        $(function () {
            $(window).on("scroll", function () {
                fnOnScroll();
            });

            $(window).on("resize", function () {
                fnOnResize();
            });

            var agTimeline = $(".chnaging-time"),
                agTimelineLine = $(".chnaging-time_line"),
                agTimelineLineProgress = $(".chnaging-time_line-progress"),
                agTimelinePoint = $(".chnaging-time-card_point-box"),
                agTimelineItem = $(".chnaging-time_item"),
                agOuterHeight = $(window).outerHeight(),
                agHeight = $(window).height(),
                f = -1,
                agFlag = false;

            function fnOnScroll() {
                agPosY = $(window).scrollTop();

                fnUpdateFrame();
            }

            function fnOnResize() {
                agPosY = $(window).scrollTop();
                agHeight = $(window).height();

                fnUpdateFrame();
            }

            function fnUpdateWindow() {
                agFlag = false;

                agTimelineLine.css({
                    top:
                        agTimelineItem.first().find(agTimelinePoint).offset().top -
                        agTimelineItem.first().offset().top,
                    bottom:
                        agTimeline.offset().top +
                        agTimeline.outerHeight() -
                        agTimelineItem.last().find(agTimelinePoint).offset().top
                });

                f !== agPosY && ((f = agPosY), agHeight, fnUpdateProgress());
            }

            function fnUpdateProgress() {
                var agTop = agTimelineItem.last().find(agTimelinePoint).offset().top;

                i = agTop + agPosY - $(window).scrollTop();
                a = agTimelineLineProgress.offset().top + agPosY - $(window).scrollTop();
                n = agPosY - a + agOuterHeight / 2;
                i <= agPosY + agOuterHeight / 2 && (n = i - a);
                agTimelineLineProgress.css({ height: n + "px" });

                agTimelineItem.each(function () {
                    var agTop = $(this).find(agTimelinePoint).offset().top;

                    agTop + agPosY - $(window).scrollTop() < agPosY + 0.5 * agOuterHeight
                        ? $(this).addClass("js-ag-active")
                        : $(this).removeClass("js-ag-active");
                });
            }

            function fnUpdateFrame() {
                agFlag || requestAnimationFrame(fnUpdateWindow);
                agFlag = true;
            }
        });
    })(jQuery);




