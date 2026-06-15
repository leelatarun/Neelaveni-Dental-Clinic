document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Persisted Storage Keys
    const BOOKINGS_KEY = 'neelaveni_bookings';
    const DOCTORS_KEY = 'neelaveni_doctors';

    // Doctor State Setup (Seed with defaults if empty)
    let doctors = JSON.parse(localStorage.getItem(DOCTORS_KEY)) || [];
    if (doctors.length === 0) {
        doctors = [
            {
                id: 'D101',
                name: 'Dr. T. Neelaveni',
                degree: 'BDS',
                experience: '12+ Years Experience',
                role: 'Clinic Founder & Head Dentist',
                bio: 'Specializes in Root Canal Treatment, crowns, cosmetic smile makeovers, and dental prosthetics. Known for her patient, reassuring approach with nervous patients.',
                gcal: 'neelaveni.dental.hyd@gmail.com',
                image: 'assets/dr_neelaveni.png',
                rating: '4.8'
            },
            {
                id: 'D102',
                name: 'Dr. R. K. Prasad',
                degree: 'MDS (Orthodontics)',
                experience: '9+ Years Experience',
                role: 'Consultant Orthodontist',
                bio: 'Expert in aligner technologies, surgical orthodontics, and restorative implants. Focuses on functional and aesthetic bite alignments for children and adults.',
                gcal: 'prasad.ortho.hyd@gmail.com',
                image: 'assets/dr_prasad.png',
                rating: '4.7'
            }
        ];
        localStorage.setItem(DOCTORS_KEY, JSON.stringify(doctors));
    }

    // Bookings State Setup (Seed with defaults if empty)
    let bookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || [];
    if (bookings.length === 0) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dayAfter = new Date(today);
        dayAfter.setDate(dayAfter.getDate() + 2);

        const formatSeedDate = (d) => d.toISOString().split('T')[0];

        bookings = [
            {
                id: 'B101',
                patientName: 'Ramesh Kumar',
                phone: '9848022338',
                email: 'ramesh.k@gmail.com',
                doctor: 'Dr. T. Neelaveni',
                service: 'Root Canal Treatment',
                date: formatSeedDate(tomorrow),
                time: '10:30 AM',
                status: 'Confirmed',
                source: 'Website',
                notes: 'Severe pain in the lower left molar.'
            },
            {
                id: 'B102',
                patientName: 'Kavitha Reddy',
                phone: '9988776655',
                email: 'kavitha.reddy@yahoo.com',
                doctor: 'Dr. R. K. Prasad',
                service: 'Orthodontic Braces Alignment',
                date: formatSeedDate(tomorrow),
                time: '03:00 PM',
                status: 'Confirmed',
                source: 'Phone Call',
                notes: 'Regular monthly braces adjustments.'
            },
            {
                id: 'B103',
                patientName: 'Amit Sharma',
                phone: '9123456789',
                email: 'amit.sharma@outlook.com',
                doctor: 'Dr. T. Neelaveni',
                service: 'General Consultation',
                date: formatSeedDate(dayAfter),
                time: '11:30 AM',
                status: 'Pending',
                source: 'Website',
                notes: 'Routine checkup and dental cleaning.'
            }
        ];
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    }

    // --- DOM Elements ---
    const patientPortal = document.getElementById('patientPortal');
    const adminPortal = document.getElementById('adminPortal');
    const adminToggleBtn = document.getElementById('adminToggleBtn');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Admin authorization
    const adminAuthModal = document.getElementById('adminAuthModal');
    const authModalClose = document.getElementById('authModalClose');
    const authCancelBtn = document.getElementById('authCancelBtn');
    const authSubmitBtn = document.getElementById('authSubmitBtn');
    const adminPasscode = document.getElementById('adminPasscode');
    const authErrorMsg = document.getElementById('authErrorMsg');

    // Dentist Container for patient landing
    const dentistsContainer = document.getElementById('dentistsContainer');

    // Interactive booking client elements
    const doctorSelect = document.getElementById('doctorSelect');
    const bookingDate = document.getElementById('bookingDate');
    const slotsContainer = document.getElementById('slotsContainer');
    const slotsHint = document.getElementById('slotsHint');
    const serviceSelect = document.getElementById('serviceSelect');
    const appointmentForm = document.getElementById('appointmentForm');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const nextStepBtn = document.getElementById('nextStepBtn');
    const backStepBtn = document.getElementById('backStepBtn');

    // Patient booking summary
    const summaryDoctor = document.getElementById('summaryDoctor');
    const summaryService = document.getElementById('summaryService');
    const summaryDate = document.getElementById('summaryDate');
    const summaryTime = document.getElementById('summaryTime');

    // Admin Panel Actions & Modals
    const adminAddBookingBtn = document.getElementById('adminAddBookingBtn');
    const adminManageStaffBtn = document.getElementById('adminManageStaffBtn');
    const adminSignOutBtn = document.getElementById('adminSignOutBtn');
    const offlineBookingModal = document.getElementById('offlineBookingModal');
    const offlineModalClose = document.getElementById('offlineModalClose');
    const offlineCancelBtn = document.getElementById('offlineCancelBtn');
    const offlineBookingForm = document.getElementById('offlineBookingForm');
    
    const offlineDoctorSelect = document.getElementById('offlineDoctorSelect');
    const offlineBookingDate = document.getElementById('offlineBookingDate');
    const offlineSlotsContainer = document.getElementById('offlineSlotsContainer');
    const offlineSlotsHint = document.getElementById('offlineSlotsHint');
    const offlineSubmitBtn = document.getElementById('offlineSubmitBtn');

    const manageStaffModal = document.getElementById('manageStaffModal');
    const staffModalClose = document.getElementById('staffModalClose');
    const staffCancelBtn = document.getElementById('staffCancelBtn');
    const addDoctorForm = document.getElementById('addDoctorForm');

    // Daily popup modal
    const dailyAppointmentsModal = document.getElementById('dailyAppointmentsModal');
    const dailyModalClose = document.getElementById('dailyModalClose');
    const dailyModalCloseBtn = document.getElementById('dailyModalCloseBtn');
    const dailyModalDateText = document.getElementById('dailyModalDateText');
    const dailyAppointmentsListContainer = document.getElementById('dailyAppointmentsListContainer');

    // Admin Dashboard Tabs & Lists
    const tabListBtn = document.getElementById('tabListBtn');
    const tabCalendarBtn = document.getElementById('tabCalendarBtn');
    const tabListContent = document.getElementById('tabListContent');
    const tabCalendarContent = document.getElementById('tabCalendarContent');

    const bookingsTableBody = document.getElementById('bookingsTableBody');
    const noBookingsState = document.getElementById('noBookingsState');
    const adminSearchInput = document.getElementById('adminSearchInput');
    const adminDoctorFilter = document.getElementById('adminDoctorFilter');

    const statTotalBookings = document.getElementById('statTotalBookings');
    const statPendingBookings = document.getElementById('statPendingBookings');
    const statConfirmedBookings = document.getElementById('statConfirmedBookings');
    const statCancelledBookings = document.getElementById('statCancelledBookings');

    const syncCalendarBtn = document.getElementById('syncCalendarBtn');
    const gcalSyncIndicator = document.getElementById('gcalSyncIndicator');
    const simulateConflicts = document.getElementById('simulateConflicts');
    const gcalConfigToggle = document.getElementById('gcalConfigToggle');
    const gcalDropdown = document.getElementById('gcalDropdown');

    // Month view controls
    const prevMonthBtn = document.getElementById('prevMonthBtn');
    const nextMonthBtn = document.getElementById('nextMonthBtn');
    const calendarCurrentMonthYear = document.getElementById('calendarCurrentMonthYear');
    const calendarDaysContainer = document.getElementById('calendarDaysContainer');
    const calendarDoctorFilter = document.getElementById('calendarDoctorFilter');

    // Calendar state
    let currentDate = new Date();
    let selectedSlot = null;
    let selectedOfflineSlot = null;
    let isAdminAuthenticated = false;

    // Time Slot constants
    const timeSlots = [
        '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', 
        '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', 
        '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', 
        '06:00 PM', '06:30 PM'
    ];

    // Set Date minimums to today
    const todayISO = new Date().toISOString().split('T')[0];
    bookingDate.min = todayISO;
    offlineBookingDate.min = todayISO;

    // --- Dynamic Doctors Rendering & Select populator ---
    function renderDoctors() {
        // Patient Landing grid
        dentistsContainer.innerHTML = '';
        doctors.forEach(doc => {
            const card = document.createElement('div');
            card.className = 'dentist-card glass-card';
            
            // Build stars
            let ratingStars = '';
            const ratingNum = parseFloat(doc.rating) || 4.5;
            const fullStars = Math.floor(ratingNum);
            for (let i = 0; i < 5; i++) {
                if (i < fullStars) {
                    ratingStars += '<i data-lucide="star" style="width: 16px; height: 16px; fill: var(--accent); color: var(--accent);"></i>';
                } else {
                    ratingStars += '<i data-lucide="star" style="width: 16px; height: 16px; color: var(--accent);"></i>';
                }
            }

            // Fallback image in case assets aren't loaded or are missing
            const imageSrc = doc.image || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%230d9488" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.5 8.5 0 0 1 13 0"/></svg>';

            card.innerHTML = `
                <div class="dentist-photo-wrapper">
                    <img src="${imageSrc}" alt="${doc.name}" class="dentist-img" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230d9488%22 stroke-width=%222%22><circle cx=%2212%22 cy=%227%22 r=%224%22/><path d=%22M5.5 21a8.5 8.5 0 0 1 13 0%22/></svg>'">
                </div>
                <div class="dentist-info">
                    <span class="dentist-role">${doc.role}</span>
                    <h4>${doc.name}</h4>
                    <span class="dentist-edu">${doc.degree} | ${doc.experience}</span>
                    <p>${doc.bio}</p>
                    <div class="dentist-rating">
                        ${ratingStars}
                        <span>(${doc.rating} out of 5)</span>
                    </div>
                    <div style="font-size:0.75rem; color: var(--text-muted); margin-top: 8px;">
                        <i data-lucide="calendar" style="width:12px; height:12px; vertical-align:middle; margin-right:4px;"></i>
                        Cal ID: ${doc.gcal}
                    </div>
                </div>
            `;
            dentistsContainer.appendChild(card);
        });

        // Dropdown Select selectors
        populateDoctorDropdown(doctorSelect, true);
        populateDoctorDropdown(offlineDoctorSelect, false);
        populateDoctorDropdown(adminDoctorFilter, true);
        populateDoctorDropdown(calendarDoctorFilter, true);
        
        lucide.createIcons();
    }

    function populateDoctorDropdown(selectElement, includeAnyOption) {
        if (!selectElement) return;
        selectElement.innerHTML = '';
        if (includeAnyOption) {
            const anyOpt = document.createElement('option');
            anyOpt.value = selectElement.id.includes('Filter') ? 'all' : 'any';
            anyOpt.innerText = selectElement.id.includes('Filter') ? 'All Doctors' : 'Any Dentist (First Available)';
            selectElement.appendChild(anyOpt);
        }
        
        doctors.forEach(doc => {
            const opt = document.createElement('option');
            opt.value = doc.name;
            opt.innerText = `${doc.name} (${doc.degree})`;
            selectElement.appendChild(opt);
        });
    }

    // Initial render
    renderDoctors();

    /* --- View Toggle / Mobile drawer --- */
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            const menuIcon = mobileMenuBtn.querySelector('i');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            if (!patientPortal.classList.contains('active')) {
                adminPortal.classList.add('hidden');
                patientPortal.classList.remove('hidden');
                adminToggleBtn.innerHTML = '<i data-lucide="shield-check"></i> Admin Portal';
                lucide.createIcons();
            }
        });
    });

    /* --- Admin Passcode Verification --- */
    adminToggleBtn.addEventListener('click', () => {
        if (adminPortal.classList.contains('hidden')) {
            if (isAdminAuthenticated) {
                showAdminDashboard();
            } else {
                adminAuthModal.classList.remove('hidden');
                adminPasscode.value = '';
                authErrorMsg.classList.add('hidden');
                adminPasscode.focus();
            }
        } else {
            adminPortal.classList.add('hidden');
            patientPortal.classList.remove('hidden');
            adminToggleBtn.innerHTML = '<i data-lucide="shield-check"></i> Admin Portal';
            lucide.createIcons();
        }
    });

    const closeAuthModal = () => {
        adminAuthModal.classList.add('hidden');
        authErrorMsg.classList.add('hidden');
    };

    authModalClose.addEventListener('click', closeAuthModal);
    authCancelBtn.addEventListener('click', closeAuthModal);

    const submitAuth = () => {
        if (adminPasscode.value === 'admin123') {
            isAdminAuthenticated = true;
            closeAuthModal();
            showAdminDashboard();
        } else {
            authErrorMsg.classList.remove('hidden');
        }
    };

    authSubmitBtn.addEventListener('click', submitAuth);
    adminPasscode.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') submitAuth();
    });

    function showAdminDashboard() {
        patientPortal.classList.add('hidden');
        adminPortal.classList.remove('hidden');
        adminToggleBtn.innerHTML = '<i data-lucide="home"></i> Patient Site';
        lucide.createIcons();
        renderAdminStats();
        renderAdminBookings();
        renderMonthlyCalendar();
    }

    /* --- Administrative Tabs Controller --- */
    tabListBtn.addEventListener('click', () => {
        tabListBtn.classList.add('active');
        tabCalendarBtn.classList.remove('active');
        tabListContent.classList.remove('hidden');
        tabListContent.classList.add('active');
        tabCalendarContent.classList.add('hidden');
        tabCalendarContent.classList.remove('active');
    });

    tabCalendarBtn.addEventListener('click', () => {
        tabCalendarBtn.classList.add('active');
        tabListBtn.classList.remove('active');
        tabCalendarContent.classList.remove('hidden');
        tabCalendarContent.classList.add('active');
        tabListContent.classList.add('hidden');
        tabListContent.classList.remove('active');
        renderMonthlyCalendar();
    });

    /* --- Client Slot Engine (Google Calendar Conflict Simulation) --- */
    const getBusySlots = (dateString, docName) => {
        const booked = bookings
            .filter(b => b.date === dateString && b.status !== 'Cancelled' && (docName === 'any' || b.doctor === docName))
            .map(b => b.time);

        // Conflict sync simulation (simulating slots blocked on external Google Calendars)
        const simEnabled = simulateConflicts.checked;
        const result = [...booked];

        if (simEnabled) {
            timeSlots.forEach(slot => {
                if (!result.includes(slot)) {
                    // pseudo-random hash to determine blocks
                    const hash = (dateString + slot + docName).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
                    if (hash % 5 === 0) {
                        result.push(slot);
                    }
                }
            });
        }
        return result;
    };

    const renderSlots = (dateVal, docVal, container, hintElement, submitBtnElement, slotSelectionHandler) => {
        container.innerHTML = '';
        if (!dateVal) {
            hintElement.style.display = 'block';
            submitBtnElement.disabled = true;
            return;
        }

        hintElement.style.display = 'none';
        
        // Sunday validation
        const dObj = new Date(dateVal);
        if (dObj.getDay() === 0) {
            container.innerHTML = '<div class="error-text" style="grid-column: 1/-1; text-align: center;">We are closed on Sundays. Please pick another day.</div>';
            submitBtnElement.disabled = true;
            return;
        }

        const busyList = getBusySlots(dateVal, docVal);

        timeSlots.forEach(slot => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'slot-btn';
            btn.innerText = slot;

            if (busyList.includes(slot)) {
                btn.classList.add('disabled');
                btn.title = "Busy (Synced conflict via Google Calendar)";
            } else {
                btn.addEventListener('click', () => {
                    container.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    slotSelectionHandler(slot);
                    submitBtnElement.disabled = false;
                });
            }
            container.appendChild(btn);
        });
    };

    // Client form slot handlers
    bookingDate.addEventListener('change', () => {
        renderSlots(bookingDate.value, doctorSelect.value, slotsContainer, slotsHint, nextStepBtn, (slot) => {
            selectedSlot = slot;
        });
    });
    doctorSelect.addEventListener('change', () => {
        renderSlots(bookingDate.value, doctorSelect.value, slotsContainer, slotsHint, nextStepBtn, (slot) => {
            selectedSlot = slot;
        });
    });

    // Next step validation
    nextStepBtn.addEventListener('click', () => {
        if (!serviceSelect.value) {
            alert('Please select a required dental service.');
            return;
        }
        summaryDoctor.innerText = doctorSelect.value === 'any' ? 'First Available Dentist' : doctorSelect.value;
        summaryService.innerText = serviceSelect.value;
        const parts = bookingDate.value.split('-');
        summaryDate.innerText = `${parts[2]}/${parts[1]}/${parts[0]}`;
        summaryTime.innerText = selectedSlot;

        step1.classList.remove('active');
        step2.classList.add('active');
    });

    backStepBtn.addEventListener('click', () => {
        step2.classList.remove('active');
        step1.classList.add('active');
    });

    // Client Form Booking Submit
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newB = {
            id: 'B' + Math.floor(100 + Math.random() * 900),
            patientName: document.getElementById('patientName').value,
            phone: document.getElementById('patientPhone').value,
            email: document.getElementById('patientEmail').value,
            doctor: doctorSelect.value === 'any' ? doctors[0].name : doctorSelect.value,
            service: serviceSelect.value,
            date: bookingDate.value,
            time: selectedSlot,
            status: 'Pending',
            source: 'Website',
            notes: document.getElementById('patientNotes').value
        };

        bookings.push(newB);
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));

        showToast("Booking Received", `Synced request for ${newB.patientName} into Google Queue.`);
        
        appointmentForm.reset();
        selectedSlot = null;
        renderSlots(bookingDate.value, doctorSelect.value, slotsContainer, slotsHint, nextStepBtn, (slot) => { selectedSlot = slot; });
        step2.classList.remove('active');
        step1.classList.add('active');
    });

    // Admin Sign Out Action
    adminSignOutBtn.addEventListener('click', () => {
        isAdminAuthenticated = false;
        adminPortal.classList.add('hidden');
        patientPortal.classList.remove('hidden');
        adminToggleBtn.innerHTML = '<i data-lucide="shield-check"></i> Admin Portal';
        lucide.createIcons();
        showToast("Logged Out", "You have signed out of the Admin Portal.");
    });

    /* --- Admin Action Modals & Form Submission --- */
    
    // Toggle Offline Booking Modal
    adminAddBookingBtn.addEventListener('click', () => {
        offlineBookingModal.classList.remove('hidden');
        offlineBookingForm.reset();
        selectedOfflineSlot = null;
        offlineSlotsContainer.innerHTML = '';
        offlineSlotsHint.style.display = 'block';
        offlineSubmitBtn.disabled = true;
    });

    const closeOfflineModal = () => {
        offlineBookingModal.classList.add('hidden');
    };
    offlineModalClose.addEventListener('click', closeOfflineModal);
    offlineCancelBtn.addEventListener('click', closeOfflineModal);

    // Offline Booking Modal dynamic slot loaders
    offlineBookingDate.addEventListener('change', () => {
        renderSlots(offlineBookingDate.value, offlineDoctorSelect.value, offlineSlotsContainer, offlineSlotsHint, offlineSubmitBtn, (slot) => {
            selectedOfflineSlot = slot;
        });
    });
    offlineDoctorSelect.addEventListener('change', () => {
        renderSlots(offlineBookingDate.value, offlineDoctorSelect.value, offlineSlotsContainer, offlineSlotsHint, offlineSubmitBtn, (slot) => {
            selectedOfflineSlot = slot;
        });
    });

    offlineBookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newB = {
            id: 'B' + Math.floor(100 + Math.random() * 900),
            patientName: document.getElementById('offlinePatientName').value,
            phone: document.getElementById('offlinePhone').value,
            email: document.getElementById('offlineEmail').value || 'N/A',
            doctor: offlineDoctorSelect.value,
            service: document.getElementById('offlineServiceSelect').value,
            date: offlineBookingDate.value,
            time: selectedOfflineSlot,
            status: 'Confirmed', // Offline bookings are immediately confirmed
            source: document.getElementById('offlineSource').value,
            notes: document.getElementById('offlineNotes').value || 'Created by receptionist.'
        };

        bookings.push(newB);
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
        
        showToast("Offline Booking Created", `Appointment registered for ${newB.patientName} (${newB.source}).`);
        closeOfflineModal();
        renderAdminStats();
        renderAdminBookings();
        renderMonthlyCalendar();
    });

    // Toggle Doctor Registry modal
    adminManageStaffBtn.addEventListener('click', () => {
        manageStaffModal.classList.remove('hidden');
        addDoctorForm.reset();
    });

    const closeStaffModal = () => {
        manageStaffModal.classList.add('hidden');
    };
    staffModalClose.addEventListener('click', closeStaffModal);
    staffCancelBtn.addEventListener('click', closeStaffModal);

    // Submit new Doctor Form
    addDoctorForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newDoc = {
            id: 'D' + Math.floor(100 + Math.random() * 900),
            name: document.getElementById('newDocName').value,
            degree: document.getElementById('newDocDegree').value,
            experience: document.getElementById('newDocExperience').value,
            role: document.getElementById('newDocRole').value,
            bio: document.getElementById('newDocBio').value,
            gcal: document.getElementById('newDocGcal').value,
            image: '', // default fallback silhouette triggered via error handler
            rating: '4.5' // default starting rating
        };

        doctors.push(newDoc);
        localStorage.setItem(DOCTORS_KEY, JSON.stringify(doctors));

        showToast("Doctor Registered", `${newDoc.name} has been added. Google Calendar ID synched.`);
        closeStaffModal();
        
        // Refresh doctors list & controls across the page
        renderDoctors();
        renderAdminStats();
        renderAdminBookings();
        renderMonthlyCalendar();
    });

    /* --- Monthly Google Calendar Rendering --- */
    function renderMonthlyCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const monthNames = [
            "January", "February", "March", "April", "May", "June", 
            "July", "August", "September", "October", "November", "December"
        ];
        
        calendarCurrentMonthYear.innerText = `${monthNames[month]} ${year}`;
        calendarDaysContainer.innerHTML = '';

        // First day of current month (day index 0-6: Sun-Sat)
        const firstDayIndex = new Date(year, month, 1).getDay();
        // Total days in current month
        const totalDays = new Date(year, month + 1, 0).getDate();

        // Render empty cells for padding
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-day-cell calendar-day-empty';
            calendarDaysContainer.appendChild(emptyCell);
        }

        // Get filter selections
        const selectedDocFilter = calendarDoctorFilter.value;
        const todayStr = new Date().toISOString().split('T')[0];

        // Render month days
        for (let day = 1; day <= totalDays; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day-cell';

            // Construct comparison date string: YYYY-MM-DD
            const formattedMonth = String(month + 1).padStart(2, '0');
            const formattedDay = String(day).padStart(2, '0');
            const cellDateStr = `${year}-${formattedMonth}-${formattedDay}`;

            if (cellDateStr === todayStr) {
                dayCell.classList.add('calendar-day-today');
            }

            dayCell.innerHTML = `<span class="calendar-day-number">${day}</span>`;

            // Filter bookings occurring on this date
            const dayBookings = bookings.filter(b => {
                const dateMatches = b.date === cellDateStr;
                const docMatches = selectedDocFilter === 'all' || b.doctor === selectedDocFilter;
                return dateMatches && docMatches;
            });

            if (dayBookings.length > 0) {
                const eventsList = document.createElement('div');
                eventsList.className = 'calendar-day-events-list';

                // Display up to 2 previews, else display counter
                dayBookings.slice(0, 2).forEach(b => {
                    const ind = document.createElement('div');
                    let indicatorClass = 'indicator-pending';
                    if (b.status === 'Confirmed') indicatorClass = 'indicator-confirmed';
                    if (b.status === 'Cancelled') indicatorClass = 'indicator-cancelled';

                    ind.className = `day-event-indicator ${indicatorClass}`;
                    ind.innerText = `${b.time.split(' ')[0]} - ${b.patientName.split(' ')[0]}`;
                    eventsList.appendChild(ind);
                });

                if (dayBookings.length > 2) {
                    const more = document.createElement('div');
                    more.className = 'day-more-events';
                    more.innerText = `+ ${dayBookings.length - 2} more`;
                    eventsList.appendChild(more);
                }
                dayCell.appendChild(eventsList);
            }

            // Click listener: open Daily Detail Modal
            dayCell.addEventListener('click', () => {
                openDailyAppointments(cellDateStr, dayBookings);
            });

            calendarDaysContainer.appendChild(dayCell);
        }
    }

    // Prev/Next month button navigators
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderMonthlyCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderMonthlyCalendar();
    });

    calendarDoctorFilter.addEventListener('change', renderMonthlyCalendar);

    /* --- Daily Appointments Modal (Calendar details list) --- */
    function openDailyAppointments(dateStr, dayBookings) {
        const parts = dateStr.split('-');
        dailyModalDateText.innerText = `${parts[2]}/${parts[1]}/${parts[0]}`;
        dailyAppointmentsListContainer.innerHTML = '';

        if (dayBookings.length === 0) {
            dailyAppointmentsListContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 20px;">No appointments scheduled for this date.</p>';
        } else {
            // Sort by time
            dayBookings.sort((a, b) => new Date(dateStr + ' ' + a.time) - new Date(dateStr + ' ' + b.time));

            dayBookings.forEach(b => {
                const item = document.createElement('div');
                item.className = 'daily-appointment-item';

                let badgeColor = 'badge-pending';
                if (b.status === 'Confirmed') badgeColor = 'badge-confirmed';
                if (b.status === 'Cancelled') badgeColor = 'badge-cancelled';

                let actionBtns = '';
                if (b.status === 'Pending') {
                    actionBtns = `
                        <div class="daily-item-actions">
                            <button class="action-btn-approve" onclick="updateDailyBookingStatus('${b.id}', 'Confirmed', '${dateStr}')">Approve</button>
                            <button class="action-btn-cancel" onclick="updateDailyBookingStatus('${b.id}', 'Cancelled', '${dateStr}')">Cancel</button>
                        </div>
                    `;
                } else if (b.status === 'Confirmed') {
                    actionBtns = `
                        <div class="daily-item-actions">
                            <button class="action-btn-cancel" onclick="updateDailyBookingStatus('${b.id}', 'Cancelled', '${dateStr}')">Cancel</button>
                        </div>
                    `;
                }

                item.innerHTML = `
                    <div class="daily-item-time">${b.time}</div>
                    <div class="daily-item-details">
                        <h5>${b.patientName} <span class="badge-status ${badgeColor}" style="padding: 2px 6px; font-size:0.65rem;">${b.status}</span></h5>
                        <p><strong>Doctor:</strong> ${b.doctor} | <strong>Source:</strong> ${b.source || 'Website'}</p>
                        <p style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">Notes: ${b.notes || 'No symptoms specified.'}</p>
                    </div>
                    ${actionBtns}
                `;
                dailyAppointmentsListContainer.appendChild(item);
            });
        }

        dailyAppointmentsModal.classList.remove('hidden');
    }

    const closeDailyModal = () => {
        dailyAppointmentsModal.classList.add('hidden');
    };
    dailyModalClose.addEventListener('click', closeDailyModal);
    dailyModalCloseBtn.addEventListener('click', closeDailyModal);

    // Global helper specifically for the Daily List modal updates
    window.updateDailyBookingStatus = (bookingId, newStatus, dateString) => {
        bookings = bookings.map(b => {
            if (b.id === bookingId) b.status = newStatus;
            return b;
        });
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));

        // Toast
        if (newStatus === 'Confirmed') {
            showToast("Approved Successfully", "Verified slots have been synced to Google Calendar.");
        } else if (newStatus === 'Cancelled') {
            showToast("Cancelled successfully", "Released booking slot from active records.");
        }

        renderAdminStats();
        renderAdminBookings();
        renderMonthlyCalendar();

        // Refresh the list inside modal
        const refreshedBookings = bookings.filter(b => b.date === dateString);
        openDailyAppointments(dateString, refreshedBookings);
    };

    /* --- Admin List Filter Rendering --- */
    function renderAdminStats() {
        const total = bookings.length;
        const pending = bookings.filter(b => b.status === 'Pending').length;
        const confirmed = bookings.filter(b => b.status === 'Confirmed').length;
        const cancelled = bookings.filter(b => b.status === 'Cancelled').length;

        statTotalBookings.innerText = total;
        statPendingBookings.innerText = pending;
        statConfirmedBookings.innerText = confirmed;
        statCancelledBookings.innerText = cancelled;
    }

    function renderAdminBookings() {
        bookingsTableBody.innerHTML = '';
        const query = adminSearchInput.value.toLowerCase();
        const dFilter = adminDoctorFilter.value;

        const filtered = bookings.filter(b => {
            const searchMatches = b.patientName.toLowerCase().includes(query) || b.phone.includes(query);
            const docMatches = dFilter === 'all' || b.doctor === dFilter;
            return searchMatches && docMatches;
        });

        if (filtered.length === 0) {
            noBookingsState.classList.remove('hidden');
        } else {
            noBookingsState.classList.add('hidden');
            
            // Sort Date & Time
            filtered.sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));

            filtered.forEach(b => {
                const tr = document.createElement('tr');
                const parts = b.date.split('-');
                const formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;

                let statusClass = 'badge-pending';
                if (b.status === 'Confirmed') statusClass = 'badge-confirmed';
                if (b.status === 'Cancelled') statusClass = 'badge-cancelled';

                let btns = '';
                if (b.status === 'Pending') {
                    btns = `
                        <button class="action-btn-approve" onclick="updateBookingStatus('${b.id}', 'Confirmed')">Approve</button>
                        <button class="action-btn-cancel" onclick="updateBookingStatus('${b.id}', 'Cancelled')">Cancel</button>
                    `;
                } else if (b.status === 'Confirmed') {
                    btns = `
                        <button class="action-btn-cancel" onclick="updateBookingStatus('${b.id}', 'Cancelled')">Cancel</button>
                    `;
                } else {
                    btns = `<span style="font-size:0.75rem; color:var(--text-muted);">No actions available</span>`;
                }

                tr.innerHTML = `
                    <td class="patient-info-cell">
                        <h5>${b.patientName}</h5>
                        <span>Notes: ${b.notes || 'No notes specified.'}</span>
                    </td>
                    <td>
                        <div>${b.phone}</div>
                        <span class="badge-status" style="background-color:#e2e8f0; color:#334155; font-size:0.65rem; padding: 2px 6px; margin-top:4px;">
                            ${b.source || 'Website'}
                        </span>
                    </td>
                    <td>
                        <strong>${b.doctor}</strong>
                        <div style="font-size:0.8rem; color:var(--text-muted);">${b.service}</div>
                    </td>
                    <td>
                        <strong>${formattedDate}</strong>
                        <div>${b.time}</div>
                    </td>
                    <td>
                        <span class="badge-status ${statusClass}">${b.status}</span>
                    </td>
                    <td>
                        <div class="actions-cell">
                            ${btns}
                        </div>
                    </td>
                `;
                bookingsTableBody.appendChild(tr);
            });
        }
    }

    adminSearchInput.addEventListener('input', renderAdminBookings);
    adminDoctorFilter.addEventListener('change', renderAdminBookings);

    window.updateBookingStatus = (bookingId, newStatus) => {
        bookings = bookings.map(b => {
            if (b.id === bookingId) b.status = newStatus;
            return b;
        });
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));

        if (newStatus === 'Confirmed') {
            showToast("Approved", "Booking slot validated and synchronized to Google Calendar feed.");
        } else if (newStatus === 'Cancelled') {
            showToast("Cancelled", "Released slot. Google Calendar integration feed updated.");
        }

        renderAdminStats();
        renderAdminBookings();
        renderMonthlyCalendar();
    };

    /* --- GCal Sync Simulations --- */
    syncCalendarBtn.addEventListener('click', () => {
        syncCalendarBtn.disabled = true;
        syncCalendarBtn.innerHTML = '<i class="spin-icon" data-lucide="loader"></i> Syncing...';
        lucide.createIcons();

        gcalSyncIndicator.innerHTML = '<span class="pulse-dot" style="background-color: var(--accent);"></span> Connecting feeds...';

        setTimeout(() => {
            syncCalendarBtn.disabled = false;
            syncCalendarBtn.innerHTML = '<i data-lucide="refresh-cw"></i> Sync Now';
            gcalSyncIndicator.innerHTML = '<span class="pulse-dot"></span> Synced';
            lucide.createIcons();
            showToast("Google Calendar Sync", `Successfully synced ${doctors.length} doctor calendar feeds!`);
        }, 1500);
    });

    gcalConfigToggle.addEventListener('click', () => {
        gcalDropdown.classList.toggle('hidden');
    });

    function showToast(title, message) {
        const toast = document.getElementById('toast');
        document.getElementById('toastTitle').innerText = title;
        document.getElementById('toastMessage').innerText = message;
        toast.classList.remove('hidden');
        setTimeout(() => { toast.classList.add('hidden'); }, 4000);
    }
});
