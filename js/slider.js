document.addEventListener("DOMContentLoaded", function() {
    
    /* СЛАЙДЕР НА ГЛАВНОЙ  */
    const track = document.getElementById('track');
    if (track) {
        const slides = track.querySelectorAll('.slide');
        const prevBtn = document.getElementById('prev');
        const nextBtn = document.getElementById('next');
        const dotsContainer = document.getElementById('dots');
        let currentIndex = 0;
        const totalSlides = slides.length;

        if (dotsContainer && totalSlides > 0) {
            slides.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            });

            const dots = dotsContainer.querySelectorAll('.dot');

            function updateSlider() {
                track.style.transform = `translateX(-${currentIndex * 100}%)`;
                dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
            }

            function goToSlide(index) {
                currentIndex = (index + totalSlides) % totalSlides;
                updateSlider();
            }

            function nextSlide() { goToSlide(currentIndex + 1); }
            function prevSlide() { goToSlide(currentIndex - 1); }

            if (nextBtn) nextBtn.addEventListener('click', nextSlide);
            if (prevBtn) prevBtn.addEventListener('click', prevSlide);

            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight') nextSlide();
                if (e.key === 'ArrowLeft') prevSlide();
            });
        }
    }

    /* КНОПКА "НАВЕРХ"*/
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
        window.addEventListener("scroll", function() {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add("visible"); 
            } else {
                scrollTopBtn.classList.remove("visible"); 
            }
        });

        scrollTopBtn.addEventListener("click", function() {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* МОБИЛЬНОЕ МЕНЮ (БУРГЕР)*/
    const burgerBtn = document.getElementById("burgerBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenuBtn = document.getElementById("closeMenuBtn"); 

    if (burgerBtn && mobileMenu && closeMenuBtn) {
        burgerBtn.addEventListener("click", function() {
            burgerBtn.classList.toggle("is-active");
            mobileMenu.classList.toggle("is-active");
        });

        closeMenuBtn.addEventListener("click", function() {
            burgerBtn.classList.remove("is-active");
            mobileMenu.classList.remove("is-active");
        });

        const menuLinks = mobileMenu.querySelectorAll('.menu__link');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove("is-active");
                mobileMenu.classList.remove("is-active");
            });
        });
    }

    /*КАТАЛОГ (ФИЛЬТРАЦИЯ И СЛАЙДЕР) */
    const filterButtons = document.querySelectorAll('.catalog__filter-btn');
    const catalogCards = document.querySelectorAll('.catalog-card');
    const sliderTrack = document.getElementById('sliderTrack');
    const btnNext = document.getElementById("btnNext");
    const btnPrev = document.getElementById("btnPrev");

    if (filterButtons.length > 0 && catalogCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const filterValue = button.getAttribute('data-filter');

                catalogCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.classList.remove('is-hidden');
                    } else {
                        card.classList.add('is-hidden');
                    }
                });

                if (sliderTrack) {
                    sliderTrack.scrollTo({ left: 0, behavior: "smooth" });
                }
            });
        });
    }

    if (sliderTrack && btnNext && btnPrev) {
        let currentIndex = 0; 

        function getScrollAmount() {
            const visibleCard = sliderTrack.querySelector('.catalog-card:not(.is-hidden)');
            if (!visibleCard) return 0;
            const cardWidth = visibleCard.offsetWidth;
            const gap = 30; 
            return cardWidth + gap;
        }

        btnNext.addEventListener("click", () => {
            const scrollAmount = getScrollAmount();
            const maxScroll = sliderTrack.scrollWidth - sliderTrack.clientWidth;
            currentIndex += scrollAmount;
            if (currentIndex > maxScroll) currentIndex = maxScroll;
            sliderTrack.scrollTo({ left: currentIndex, behavior: "smooth" });
        });

        btnPrev.addEventListener("click", () => {
            const scrollAmount = getScrollAmount();
            currentIndex -= scrollAmount;
            if (currentIndex < 0) currentIndex = 0;
            sliderTrack.scrollTo({ left: currentIndex, behavior: "smooth" });
        });
    }

    /* МЕГА-КАРТОЧКИ ПРОДУКТОВ */
    const productContent = document.getElementById("productContent");

    if (productContent) {
        const productsData = {
            'afishi': { title: 'Афиши', image: 'img/афиша каталог.png', desc: 'Яркие и качественные афиши для ваших мероприятий. Печать на плотной бумаге, стойкие цвета. Любые форматы от А3 до А0.', price: 'от 150 ₽ / шт' },
            'visitki': { title: 'Визитки', image: 'img/визиткикаталог.png', desc: 'Печатаем визитки от 1 штуки. Различные виды бумаги, ламинация, тиснение. Быстро, недорого и качественно. Поможем с макетом.', price: 'от 2 ₽ / шт' },
            'buklety': { title: 'Буклеты', image: 'img/буклеты каталог.png', desc: 'Многостраничные буклеты для вашего бизнеса. Отличное решение для презентации услуг или меню. Сочные цвета и четкая печать.', price: 'от 15 ₽ / шт' },
            'kupony': { title: 'Купоны', image: 'img/купоны каталог.png', desc: 'Купоны со скидками — отличный маркетинговый ход. Печать на глянцевой или матовой бумаге с перфорацией (по желанию).', price: 'от 5 ₽ / шт' },
            'listovki': { title: 'Листовки', image: 'img/листовки.png', desc: 'Раздаточный материал, который работает. Яркая печать, доступная цена. Идеально для промо-акций и раздачи на улице.', price: 'от 4 ₽ / шт' },
            'oblozhki': { title: 'Обложки', image: 'img/обложки каталог.png', desc: 'Индивидуальные обложки для меню, папок или блокнотов. Плотный картон, ламинация, возможность тиснения логотипа.', price: 'от 120 ₽ / шт' },
            'nakleyki': { title: 'Наклейки', image: 'img/наклейки.png', desc: 'Стикеры и наклейки любой формы и размера. На виниловой пленке, бумаге или прозрачной основе. Стойкие к влаге.', price: 'от 10 ₽ / шт' },
            'kruzhki': { title: 'Кружки', image: 'img/кружки.png', desc: 'Качественная сублимационная печать на керамических кружках. Идеально для корпоративных подарков. Стойкая печать.', price: 'от 450 ₽ / шт' },
            'magnity': { title: 'Магниты', image: 'img/магниты.png', desc: 'Сувенирные магниты на холодильник. Запечатываем ваши фото или логотипы. Хороший недорогой корпоративный подарок.', price: 'от 50 ₽ / шт' },
            'pakety': { title: 'Пакеты', image: 'img/пакеты.png', desc: 'Брендированные бумажные или полиэтиленовые пакеты. Ваш логотип будет носить каждый клиент. Разные размеры.', price: 'от 25 ₽ / шт' },
            'odezhda': { title: 'Печать на одежде', image: 'img/печать на одежде.png', desc: 'Футболки, худи, свитшоты с вашим дизайном. Используем технологию DTF и шелкографию. Стойкая печать, не трескается.', price: 'от 800 ₽ / шт' },
            'brendirovanie': { title: 'Брендирование', image: 'img/брендирование.png', desc: 'Нанесение логотипа на любые поверхности: ручки, ежедневники, термосы, флешки. Подберем сувениры под ваш бюджет.', price: 'по запросу' }
        };

        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const product = productsData[productId];

        if (product) {
            document.title = product.title + " — Your Idea";
            productContent.innerHTML = `
                <div class="product__image-wrap">
                    <img src="${product.image}" alt="${product.title}" class="product__image">
                </div>
                <div class="product__info">
                    <h1 class="product__title">${product.title}</h1>
                    <p class="product__desc">${product.desc}</p>
                    <div class="product__price">${product.price}</div>
                    <a href="calculator.html?service=${productId}" class="service-card__button">заказать</a>
                </div>
            `;
        } else {
            productContent.innerHTML = `<h2 style="color: white; text-align:center;">Товар не найден :(</h2>`;
        }
    }

    /*КАЛЬКУЛЯТОР */
    const tabs = document.querySelectorAll('.calc-tab');
    const filtersPaper = document.getElementById('filters-paper');
    const filtersOther = document.getElementById('filters-other');
    const totalPriceEl = document.getElementById("totalPrice");
    const calcBtn = document.getElementById("calcBtn");
    const checkoutBtn = document.getElementById("checkoutBtn");

    if (tabs.length > 0 && totalPriceEl) {
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                tabs.forEach(t => t.classList.remove('active'));
                if(filtersPaper) filtersPaper.classList.remove('active');
                if(filtersOther) filtersOther.classList.remove('active');
                this.classList.add('active');
                if (this.getAttribute('data-tab') === 'paper') {
                    if(filtersPaper) filtersPaper.classList.add('active');
                } else {
                    if(filtersOther) filtersOther.classList.add('active');
                }
                totalPriceEl.textContent = "0";
            });
        });

        const urlParams = new URLSearchParams(window.location.search);
        const preSelectedService = urlParams.get('service');
        
        if (preSelectedService) {
            const paperServiceSelect = document.getElementById('paper-service');
            const otherServiceSelect = document.getElementById('other-service');
            
            if (paperServiceSelect && otherServiceSelect) {
                const isPaper = Array.from(paperServiceSelect.options).some(opt => opt.value === preSelectedService);
                const isOther = Array.from(otherServiceSelect.options).some(opt => opt.value === preSelectedService);

                if (isPaper) {
                    const paperTab = document.querySelector('.calc-tab[data-tab="paper"]');
                    if(paperTab) paperTab.click();
                    paperServiceSelect.value = preSelectedService;
                    if (calcBtn) calcBtn.click(); 
                } else if (isOther) {
                    const otherTab = document.querySelector('.calc-tab[data-tab="other"]');
                    if(otherTab) otherTab.click();
                    otherServiceSelect.value = preSelectedService;
                    if (calcBtn) calcBtn.click(); 
                }
            }
        }

        if (calcBtn) {
            calcBtn.addEventListener("click", function() {
                const isPaperTab = document.querySelector('.calc-tab[data-tab="paper"]').classList.contains('active');
                let total = 0;
                if (isPaperTab) {
                    const service = document.getElementById("paper-service").value;
                    const quantity = parseInt(document.getElementById("paper-quantity").value);
                    const format = document.getElementById("paper-format").value;
                    const paper = document.getElementById("paper-type").value;
                    const density = document.getElementById("paper-density").value;
                    const color = document.getElementById("paper-color").value;
                    const extra = document.getElementById("paper-extra").value;

                    const basePrices = { afishi: 50, visitki: 3, buklety: 15, kupony: 5, listovki: 4, oblozhki: 120, nakleyki: 10 };
                    const formatM = { a6: 1, a5: 1.5, a4: 2.5 };
                    const paperM = { offset: 1, coated: 1.3 };
                    const densityM = { '130': 1, '250': 1.2, '300': 1.4 };
                    const colorM = { '4+0': 1, '4+4': 1.5 };
                    const extraM = { none: 1, lamination: 1.3 };

                    total = basePrices[service] * quantity * formatM[format] * paperM[paper] * densityM[density] * colorM[color] * extraM[extra];
                } else {
                    const service = document.getElementById("other-service").value;
                    const quantity = parseInt(document.getElementById("other-quantity").value);
                    const size = document.getElementById("other-size").value;
                    const material = document.getElementById("other-material").value;
                    const application = document.getElementById("other-application").value;
                    const extra = document.getElementById("other-extra").value;

                    const basePricesOther = { kruzhki: 350, magnity: 50, pakety: 25, odezhda: 800, brendirovanie: 500 };
                    const sizeM = { s: 1, m: 1.1, l: 1.2 };
                    const materialM = { standard: 1, premium: 1.5 };
                    const applicationM = { dtf: 1, silk: 1.3 };
                    const extraMOther = { none: 1, pack: 1.1 };

                    total = basePricesOther[service] * quantity * sizeM[size] * materialM[material] * applicationM[application] * extraMOther[extra];
                }
                totalPriceEl.textContent = Math.round(total).toLocaleString('ru-RU');
            });
        }

        if (checkoutBtn) {
            checkoutBtn.addEventListener("click", function(e) {
                const total = totalPriceEl.textContent;
                if (total === "0") {
                    e.preventDefault();
                    alert("Пожалуйста, сначала нажмите 'рассчитать', чтобы узнать стоимость.");
                    return;
                }
                const isPaperTab = document.querySelector('.calc-tab[data-tab="paper"]').classList.contains('active');
                let commentText = "";
                const getText = (id) => {
                    const el = document.getElementById(id);
                    return el.options[el.selectedIndex].text.replace(/.*:\s*/, '');
                };
                if (isPaperTab) {
                    commentText = `Заявка (Бумага): ${getText('paper-service')}, ${getText('paper-quantity')}, ${getText('paper-format')}, ${getText('paper-type')}, ${getText('paper-density')}, ${getText('paper-color')}, ${getText('paper-extra')}. Сумма: ${total} ₽.`;
                } else {
                    commentText = `Заявка (Другое): ${getText('other-service')}, ${getText('other-quantity')}, ${getText('other-size')}, ${getText('other-material')}, ${getText('other-application')}, ${getText('other-extra')}. Сумма: ${total} ₽.`;
                }
                this.href = `contacts.html?comment=${encodeURIComponent(commentText)}`;
            });
        }
    }

    /*АВТОЗАПОЛНЕНИЕ В КОНТАКТАХ */
    const commentInput = document.getElementById("commentInput");
    if (commentInput) {
        const urlParams = new URLSearchParams(window.location.search);
        const commentParam = urlParams.get('comment');
        if (commentParam) {
            commentInput.value = decodeURIComponent(commentParam);
            commentInput.readOnly = true; 
        }
    }

        /* ОТПРАВКА ФОРМЫ КОНТАКТОВ (ПОКАЗ СООБЩЕНИЯ) */
        {

            const contactForm = document.getElementById("contactForm");
            const formContainer = document.getElementById("formContainer");
            const successContainer = document.getElementById("successContainer");
    
            if (!contactForm || !formContainer || !successContainer) return;
    
            const nameInput = document.getElementById("nameInput");
            const contactInput = document.getElementById("contactInput");
            const commentInput = document.getElementById("commentInput");
    
            const nameError = document.getElementById("nameError");
            const contactError = document.getElementById("contactError");
            const commentError = document.getElementById("commentError");
    
            // проверка ФИО: минимум имя и фамилия, только буквы, пробелы и дефис
            function validateName() {
                const value = nameInput.value.trim();
                if (value === "") {
                    return "Укажите ФИО";
                }
                if (!/^[а-яёА-ЯЁa-zA-Z\- ]+$/.test(value)) {
                    return "ФИО может содержать только буквы, пробелы и дефис";
                }
                if (value.split(/\s+/).length < 2) {
                    return "Укажите хотя бы имя и фамилию";
                }
                return "";
            }
    
            // проверка контакта: почта или российский телефон
            function validateContact() {
                const value = contactInput.value.trim();
                if (value === "") {
                    return "Укажите телефон или почту";
                }
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
                const phoneRegex = /^(\+7|8)[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
                if (!emailRegex.test(value) && !phoneRegex.test(value)) {
                    return "Введите корректную почту или телефон (например +79991234567)";
                }
                return "";
            }
    
            function validateComment() {
                const value = commentInput.value.trim();
                if (value === "") {
                    return "Напишите ваше сообщение";
                }
                if (value.length < 10) {
                    return "Сообщение слишком короткое (минимум 10 символов)";
                }
                if (value.length > 500) {
                    return "Сообщение слишком длинное (максимум 500 символов)";
                }
                return "";
            }
    
            // показывает ошибку под полем или сбрасывает её
            function showError(input, errorSpan, message) {
                if (message) {
                    errorSpan.textContent = message;
                    input.classList.add("input-error");
                    return false;
                }
                errorSpan.textContent = "";
                input.classList.remove("input-error");
                return true;
            }
    
            contactForm.addEventListener("submit", function(event) {
                event.preventDefault();
    
                const isNameValid = showError(nameInput, nameError, validateName());
                const isContactValid = showError(contactInput, contactError, validateContact());
                const isCommentValid = showError(commentInput, commentError, validateComment());
    
                if (isNameValid && isContactValid && isCommentValid) {
                    formContainer.style.display = "none";
                    successContainer.style.display = "block";
                    contactForm.reset();
                }
            });
    
            // ошибка исчезает, как только пользователь начинает исправлять поле
            nameInput.addEventListener("input", () => showError(nameInput, nameError, ""));
            contactInput.addEventListener("input", () => showError(contactInput, contactError, ""));
            commentInput.addEventListener("input", () => showError(commentInput, commentError, ""));
        }
    });    

  