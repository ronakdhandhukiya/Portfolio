 (function() {
           
            window.addEventListener('scroll', function() {
                const navbar = document.querySelector('.navbar');
                if (window.scrollY > 50) {
                    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                    navbar.style.padding = '10px 0';
                } else {
                    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                    navbar.style.padding = '15px 0';
                }
            });

            
            const fadeElements = document.querySelectorAll('.fade-in');
            const fadeInOnScroll = function() {
                fadeElements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = 150;
                    if (elementTop < window.innerHeight - elementVisible) {
                        element.classList.add('visible');
                    }
                });
            };
            window.addEventListener('scroll', fadeInOnScroll);
            fadeInOnScroll();

           
            const skillBars = document.querySelectorAll('.skill-per');
            const animateSkillBars = function() {
                skillBars.forEach(bar => {
                    const barTop = bar.getBoundingClientRect().top;
                    if (barTop < window.innerHeight - 100) {
                        const percent = bar.getAttribute('data-percent');
                        bar.style.width = percent + '%';
                    }
                });
            };
            window.addEventListener('scroll', animateSkillBars);
            animateSkillBars(); // immediate check

            // Smooth scroll for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 70,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        })();