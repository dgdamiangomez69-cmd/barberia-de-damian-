/* ==========================================================================
   BARBERÍA DAMIÁN - PREMIUM JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Mobile Navigation & Header Scroll
    // ==========================================================================
    const mainHeader = document.getElementById('main-header');
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top');

    // Toggle Mobile Menu
    mobileNavToggle.addEventListener('click', () => {
        navbar.classList.toggle('open');
        const icon = mobileNavToggle.querySelector('i');
        if (navbar.classList.contains('open')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close Mobile Menu on Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
            mobileNavToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // Header Scroll Effect & Back to Top Visibility
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }

        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
        
        highlightActiveSection();
    });

    // Back to top scroll execution
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Highlighting Active Section in Navbar on Scroll
    const sections = document.querySelectorAll('section, main');
    function highlightActiveSection() {
        let scrollPosition = window.scrollY + 120; // offset for sticky header

        sections.forEach(section => {
            if (section.id) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${section.id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }

    // ==========================================================================
    // 2. Booking Widget Wizard Core Logic
    // ==========================================================================
    let bookingState = {
        service: 'Corte de Cabello',
        price: '15',
        barber: 'Damián',
        date: null,        // JS Date object
        time: null,        // e.g., "14:30"
        name: '',
        phone: ''
    };

    let currentStep = 1;
    const totalSteps = 4;

    const stepDots = document.querySelectorAll('.step-dot');
    const stepContents = document.querySelectorAll('.booking-step-content');
    const nextBtns = document.querySelectorAll('.next-step-btn');
    const prevBtns = document.querySelectorAll('.prev-step-btn');

    // Update Wizard UI View
    function updateWizardUI() {
        // Hide all step contents, show current
        stepContents.forEach(content => content.classList.remove('active'));
        document.getElementById(`step-content-${currentStep}`).classList.add('active');

        // Update step indicator dots style
        stepDots.forEach((dot, index) => {
            const stepNum = index + 1;
            dot.className = 'step-dot'; // reset
            
            if (stepNum === currentStep) {
                dot.classList.add('active');
            } else if (stepNum < currentStep) {
                dot.classList.add('completed');
            }
        });

        // Specific actions for step transitions
        if (currentStep === 3) {
            // Re-render calendar to ensure correct states
            renderCalendar();
            // Validate next button on step 3
            validateStep3Next();
        } else if (currentStep === 4) {
            updateBookingSummary();
        }
    }

    // Next Step Event Handlers
    document.getElementById('next-to-step-2').addEventListener('click', () => {
        // Read selected service
        const selectedServiceInput = document.querySelector('input[name="booking-service"]:checked');
        if (selectedServiceInput) {
            bookingState.service = selectedServiceInput.value;
            bookingState.price = selectedServiceInput.dataset.price;
        }
        currentStep = 2;
        updateWizardUI();
    });

    document.getElementById('next-to-step-3').addEventListener('click', () => {
        // Read selected barber
        const selectedBarberInput = document.querySelector('input[name="booking-barber"]:checked');
        if (selectedBarberInput) {
            bookingState.barber = selectedBarberInput.value;
        }
        currentStep = 3;
        updateWizardUI();
    });

    document.getElementById('next-to-step-4').addEventListener('click', () => {
        if (bookingState.date && bookingState.time) {
            currentStep = 4;
            updateWizardUI();
        }
    });

    // Previous Step Event Handlers
    document.getElementById('prev-to-step-1').addEventListener('click', () => {
        currentStep = 1;
        updateWizardUI();
    });

    document.getElementById('prev-to-step-2').addEventListener('click', () => {
        currentStep = 2;
        updateWizardUI();
    });

    document.getElementById('prev-to-step-3').addEventListener('click', () => {
        currentStep = 3;
        updateWizardUI();
    });

    // Quick Book buttons in Services Section
    const quickBookButtons = document.querySelectorAll('.quick-book-btn');
    quickBookButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const serviceValue = e.target.dataset.service;
            
            // Map data-service to radio input value and select it
            let serviceName = "Corte de Cabello";
            if (serviceValue === 'barba') serviceName = "Arreglo de Barba";
            else if (serviceValue === 'combo') serviceName = "Combo Premium";
            else if (serviceValue === 'facial') serviceName = "Tratamiento Facial";

            const radio = document.querySelector(`input[name="booking-service"][value="${serviceName}"]`);
            if (radio) {
                radio.checked = true;
                bookingState.service = radio.value;
                bookingState.price = radio.dataset.price;
            }

            // Reset wizard to step 2 directly after service selection
            currentStep = 2;
            updateWizardUI();

            // Smooth Scroll to booking section
            document.getElementById('booking').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Update Step 4 Confirmation Panel HTML
    function updateBookingSummary() {
        document.getElementById('summary-service').textContent = bookingState.service;
        document.getElementById('summary-price').textContent = `$${bookingState.price}`;
        document.getElementById('summary-barber').textContent = bookingState.barber;
        
        if (bookingState.date) {
            const options = { weekday: 'long', day: 'numeric', month: 'long' };
            const dateStr = bookingState.date.toLocaleDateString('es-ES', options);
            // Capitalize first letter
            document.getElementById('summary-date').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
        }
        
        document.getElementById('summary-time').textContent = bookingState.time ? `${bookingState.time} hs` : '';
    }

    // ==========================================================================
    // 3. Dynamic Calendar Widget Logic
    // ==========================================================================
    const monthYearLabel = document.getElementById('calendar-month-year');
    const calendarDaysContainer = document.getElementById('calendar-days');
    const prevMonthBtn = document.getElementById('prev-month-btn');
    const nextMonthBtn = document.getElementById('next-month-btn');
    
    let calendarDate = new Date(); // Date context for viewing calendar months
    let selectedDateElem = null;

    const spanishMonths = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    function renderCalendar() {
        const currentYear = calendarDate.getFullYear();
        const currentMonth = calendarDate.getMonth();

        // Display Header Month/Year in Spanish
        monthYearLabel.textContent = `${spanishMonths[currentMonth]} ${currentYear}`;

        // Clear previous calendar days
        calendarDaysContainer.innerHTML = '';

        // First day of month index (0: Sunday, 1: Monday, ...)
        const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
        // Total days in current month
        const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
        // Today's date object for blocking past days
        const today = new Date();
        today.setHours(0,0,0,0);

        // Render Empty Blank days for alignment offset
        for (let i = 0; i < firstDayIndex; i++) {
            const blankDay = document.createElement('div');
            blankDay.classList.add('calendar-day-empty');
            calendarDaysContainer.appendChild(blankDay);
        }

        // Render Actual Days of the Month
        for (let day = 1; day <= totalDays; day++) {
            const dayElem = document.createElement('div');
            dayElem.classList.add('calendar-day');
            dayElem.textContent = day;

            const thisDayDate = new Date(currentYear, currentMonth, day);
            
            // Check constraints:
            // 1. In the past
            // 2. Is Sunday (0 = Sunday - Closed)
            const isPast = thisDayDate < today;
            const isSunday = thisDayDate.getDay() === 0;

            if (isPast || isSunday) {
                dayElem.classList.add('disabled');
            } else {
                // Check if this day is today
                const isToday = thisDayDate.getTime() === today.getTime();
                if (isToday) {
                    dayElem.classList.add('today');
                }

                // Check if this day is currently selected
                if (bookingState.date && thisDayDate.getTime() === bookingState.date.getTime()) {
                    dayElem.classList.add('selected');
                    selectedDateElem = dayElem;
                }

                // Click handler for valid days
                dayElem.addEventListener('click', () => {
                    // Deselect previous
                    if (selectedDateElem) {
                        selectedDateElem.classList.remove('selected');
                    }
                    // Select new
                    dayElem.classList.add('selected');
                    selectedDateElem = dayElem;
                    
                    bookingState.date = thisDayDate;
                    bookingState.time = null; // Reset time slot on new day selection
                    
                    // Render relevant slots
                    generateTimeSlots(thisDayDate);
                    validateStep3Next();
                });
            }

            calendarDaysContainer.appendChild(dayElem);
        }

        // Block going to previous months if viewing current month
        const actualToday = new Date();
        if (currentYear <= actualToday.getFullYear() && currentMonth <= actualToday.getMonth()) {
            prevMonthBtn.style.opacity = '0.3';
            prevMonthBtn.style.pointerEvents = 'none';
        } else {
            prevMonthBtn.style.opacity = '1';
            prevMonthBtn.style.pointerEvents = 'auto';
        }
    }

    // Month navigation clicks
    prevMonthBtn.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        renderCalendar();
    });

    // ==========================================================================
    // 4. Time Slots Generator
    // ==========================================================================
    const timeSlotsGrid = document.getElementById('time-slots-grid');

    function generateTimeSlots(date) {
        timeSlotsGrid.innerHTML = '';
        const today = new Date();
        
        // Typical hours: 10:00 to 20:00, every 1 hour (except lunch break 14:00 maybe? Let's offer standard slots)
        const hourSlots = [
            '10:00', '11:00', '12:00', '13:00', '15:00', '16:00', '17:00', '18:00', '19:00'
        ];

        let slotsRenderedCount = 0;

        hourSlots.forEach(slot => {
            const [hour, minutes] = slot.split(':').map(Number);
            const slotDateTime = new Date(date);
            slotDateTime.setHours(hour, minutes, 0, 0);

            // If selected date is today, check if hour has already passed
            if (date.toDateString() === today.toDateString() && slotDateTime <= today) {
                return; // skip passed hours for today
            }

            const slotBtn = document.createElement('div');
            slotBtn.classList.add('time-slot');
            slotBtn.textContent = slot;

            if (bookingState.time === slot) {
                slotBtn.classList.add('selected');
            }

            slotBtn.addEventListener('click', () => {
                // Deselect other slots
                const selected = timeSlotsGrid.querySelector('.time-slot.selected');
                if (selected) {
                    selected.classList.remove('selected');
                }
                slotBtn.classList.add('selected');
                
                bookingState.time = slot;
                validateStep3Next();
            });

            timeSlotsGrid.appendChild(slotBtn);
            slotsRenderedCount++;
        });

        if (slotsRenderedCount === 0) {
            timeSlotsGrid.innerHTML = '<span class="no-date-selected">No quedan turnos disponibles para hoy. Selecciona otra fecha.</span>';
        }
    }

    // Enable/Disable Step 3 next button based on selection validity
    function validateStep3Next() {
        const nextBtnStep3 = document.getElementById('next-to-step-4');
        if (bookingState.date && bookingState.time) {
            nextBtnStep3.disabled = false;
        } else {
            nextBtnStep3.disabled = true;
        }
    }

    // ==========================================================================
    // 5. Booking Confirmation & WhatsApp Redirection
    // ==========================================================================
    const submitBtn = document.getElementById('btn-submit-booking');
    const contactForm = document.getElementById('booking-contact-form');
    const whatsappConfirmBtn = document.getElementById('btn-whatsapp-confirm');
    const resetBookingBtn = document.getElementById('btn-reset-booking');

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Trigger default HTML validation
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Save input values
        bookingState.name = document.getElementById('booking-name').value.trim();
        bookingState.phone = document.getElementById('booking-phone').value.trim();

        // Format Date for text
        const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
        let formattedDate = bookingState.date.toLocaleDateString('es-ES', options);
        formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

        // Build WhatsApp Message Body
        const messageText = `¡Hola *Barbería Damián*! Me gustaría confirmar una reserva:\n\n` +
            `💈 *Servicio:* ${bookingState.service} ($${bookingState.price})\n` +
            `✂️ *Barbero:* ${bookingState.barber}\n` +
            `📅 *Fecha:* ${formattedDate}\n` +
            `⏰ *Hora:* ${bookingState.time} hs\n\n` +
            `👤 *Cliente:* ${bookingState.name}\n` +
            `📱 *Teléfono:* ${bookingState.phone}\n\n` +
            `Quedo a la espera de la confirmación final. ¡Muchas gracias!`;

        // URL encode the message
        const encodedMessage = encodeURIComponent(messageText);
        
        // Barber shop simulated business phone number (argentinian prefix example, client can adjust)
        const businessPhone = '5491198765432'; 
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${businessPhone}&text=${encodedMessage}`;

        // Set the href on the success WhatsApp redirect button
        whatsappConfirmBtn.href = whatsappUrl;

        // Show step 5 (success view)
        currentStep = 5;
        updateWizardUI();
    });

    // Reset Wizard Flow to Book another appointment
    resetBookingBtn.addEventListener('click', () => {
        // Clear state
        bookingState = {
            service: 'Corte de Cabello',
            price: '15',
            barber: 'Damián',
            date: null,
            time: null,
            name: '',
            phone: ''
        };
        
        // Reset Inputs
        contactForm.reset();
        
        // Reset radio service checking default
        document.querySelector('input[name="booking-service"][value="Corte de Cabello"]').checked = true;
        document.querySelector('input[name="booking-barber"][value="Damián"]').checked = true;
        
        // Clear calendar and slots UI
        selectedDateElem = null;
        timeSlotsGrid.innerHTML = '<span class="no-date-selected">Selecciona un día del calendario para ver horarios.</span>';

        currentStep = 1;
        updateWizardUI();
    });
});
