/* 
   Functions;
   1 setTheme(theme) /applies data-theme attribute + saves to localStorage
   2 initTheme() /oads saved theme or detects OS preference
   3 showGreenMessage() /displays a static call-to-action message
   4 initHoverImage() /shows/hides image description on hover/focus
   5 imageClickReveal() /toggles about-page image caption on click
   6 initFormValidation() /validates and handles the Get Involved form
   7 setActivePage() /marks the current page's nav link as active
   */

document.addEventListener('DOMContentLoaded', () => {

    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    };


    const initTheme = () => {
        const saved = localStorage.getItem('theme');
        if (saved && ['light', 'dark', 'nature'].includes(saved)) {
            setTheme(saved);
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setTheme('dark');
        } else {
            setTheme('nature');
        }
    };

    initTheme();

    //1 Wire up theme buttons (present on index.html)
    document.querySelectorAll('.theme-buttons button').forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme') ||
                          btn.textContent.toLowerCase().replace(/\s*theme\s*/i, '').trim();
            if (['light', 'dark', 'nature'].includes(theme)) {
                setTheme(theme);
            }
        });
    });

    //2 GREEN MESSAGE 

    /**
     * showGreenMessage()
     * Input #greenMessage element.
     * Output:  Sets the innerHTML of #greenMessage with an invite to get involved.
     */
    const messageElement = document.getElementById('greenMessage');
    if (messageElement) {
        messageElement.innerHTML =
            '🌱 Want to help restore Uganda\'s forests? ' +
            '<a href="about.html#contact-heading">Get involved — every contribution counts.</a>';
    }

    //3 HOVER IMAGE DESCRIPTION 

    /**
     * initHoverImage()
     * Input:   Mouse/keyboard events on #treeImg element.
     * Output:  Toggles display of #hoverDesc paragraph.
     */
    const treeImg   = document.getElementById('treeImg');
    const hoverDesc = document.getElementById('hoverDesc');

    if (treeImg && hoverDesc) {
        const show = () => { hoverDesc.style.display = 'block'; };
        const hide = () => { hoverDesc.style.display = 'none';  };

        treeImg.addEventListener('mouseover', show);
        treeImg.addEventListener('mouseout',  hide);
        treeImg.addEventListener('focus',     show);
        treeImg.addEventListener('blur',      hide);
    }

    //4 ABOUT PAGE – IMAGE CLICK REVEAL 

    /**
     * imageClickReveal()
     * Input:   click and keydown (Enter/Space) events on #mainImage
     * Output:  Toggles display of #imageDesc and aria-expanded attribute.
     */
    const mainImage = document.getElementById('mainImage');
    const imageDesc = document.getElementById('imageDesc');

    if (mainImage && imageDesc) {
        mainImage.style.cursor = 'pointer';
        mainImage.setAttribute('aria-expanded', 'false');
        mainImage.setAttribute('role', 'button');
        mainImage.setAttribute('tabindex', '0');

        const toggleDesc = () => {
            const isHidden = imageDesc.style.display === 'none' || imageDesc.style.display === '';
            imageDesc.style.display = isHidden ? 'block' : 'none';
            mainImage.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        };

        mainImage.addEventListener('click',   toggleDesc);
        mainImage.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleDesc();
            }
        });
    }

    //5 FORM VALIDATION (about.html)

    /**
     * initFormValidation()
     * Input:   Click event on #submitBtn button.
     * Output:  Displays success or error message in #formMessage.
     */
    const submitBtn = document.getElementById('submitBtn');
    const formMsg   = document.getElementById('formMessage');

    if (submitBtn && formMsg) {
        submitBtn.addEventListener('click', () => {
            const name    = document.getElementById('contact-name')?.value.trim();
            const email   = document.getElementById('contact-email')?.value.trim();
            const message = document.getElementById('contact-message')?.value.trim();

            formMsg.className   = 'form-message';
            formMsg.textContent = '';

            if (!name || !email || !message) {
                formMsg.className   = 'form-message error';
                formMsg.textContent = '⚠ Please fill in all required fields (Name, Email, Message).';
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                formMsg.className   = 'form-message error';
                formMsg.textContent = '⚠ Please enter a valid email address.';
                return;
            }

            formMsg.className   = 'form-message success';
            formMsg.textContent = `✅ Thank you, ${name}! Your message has been received. We'll be in touch soon.`;

            document.getElementById('contact-name').value    = '';
            document.getElementById('contact-email').value   = '';
            document.getElementById('contact-message').value = '';
            const interest = document.getElementById('contact-interest');
            if (interest) interest.value = '';
        });
    }

    //6 HIGHLIGHT ACTIVE NAV-LINK

    /**
     * setActivePage()
     * Input:   window.location.pathname (current URL path).
     * Output:  Adds class="active" and aria-current="page" to matching nav link.
     */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

});
