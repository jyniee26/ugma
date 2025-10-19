document.addEventListener('DOMContentLoaded', () => {
    console.log('Script loaded successfully');

    // Helper function for PHP currency formatting
    function formatPHP(amount) {
        return `₱${amount.toLocaleString('en-PH', { 
            minimumFractionDigits: 0, 
            maximumFractionDigits: 2 
        })}`;
    }

    
    const loginBtn = document.getElementById('loginBtn');
    const gmailInput = document.getElementById('gmailInput');
    const passwordInput = document.getElementById('passwordInput');
    const loginMessage = document.getElementById('loginMessage');
    const loginPage = document.getElementById('loginPage');
    const welcomePage = document.getElementById('welcomePage');
    const bookFlightBtn = document.getElementById('bookFlightBtn');
    const bookingForm = document.getElementById('bookingForm');
    const searchFlightBtn = document.getElementById('searchFlightBtn');
    const flightType = document.getElementById('flightType');
    const roundTripFields = document.getElementById('roundTripFields');
    const oneWayFields = document.getElementById('oneWayFields');
    const flightList = document.getElementById('flightList');
    const priceRange = document.getElementById('priceRange');
    const priceRangeValue = document.getElementById('priceRangeValue');
    const passengerForms = document.getElementById('passengerForms');
    const submitPassengerBtn = document.getElementById('submitPassengerBtn');
    const summaryStep = document.getElementById('summaryStep');
    const summaryDetails = document.getElementById('summaryDetails');
    const bookNowBtn = document.getElementById('bookNowBtn');
    const discountStep = document.getElementById('discountStep');
    const discountForms = document.getElementById('discountForms');
    const submitDiscountBtn = document.getElementById('submitDiscountBtn');

    
    const backToWelcomeBtn = document.getElementById('backToWelcomeBtn');
    const backToBookingDetailsBtn = document.getElementById('backToBookingDetailsBtn');
    const backToFlightStepDiscountBtn = document.getElementById('backToFlightStepDiscountBtn');
    const backToDiscountStepBtn = document.getElementById('backToDiscountStepBtn');
    const backToPassengerStepBtn = document.getElementById('backToPassengerStepBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const backToSummaryBtn = document.getElementById('backToSummaryBtn');
    const printReceiptBtn = document.getElementById('printReceiptBtn');
    const downloadPDFBtn = document.getElementById('downloadPDFBtn');
    const newBookingBtn = document.getElementById('newBookingBtn');
    const receiptDetails = document.getElementById('receiptDetails');

    // Initialize flight and discount tracking
    window.selectedDepartFlight = null;
    window.selectedReturnFlight = null;
    window.selectedFlights = [];
    window.passengerDiscounts = []; // {type: 'student/pwd/senior/none', id: 'ID_NUMBER'}

    // Flight schedules array with PHP prices
    const flightSchedules = [
        { 
            type: 'round', 
            from: 'Ninoy Aquino International Airport (MNL)', 
            to: 'Mactan-Cebu International Airport (CEB)', 
            time: '08:00 AM', 
            price: 7500,
            seats: 50, 
            hours: 1.5, 
            flightNo: '5J 560', 
            fareType: 'Promo Fare',
            terminal: 'T3'
        },
        { 
            type: 'round', 
            from: 'Mactan-Cebu International Airport (CEB)', 
            to: 'Davao International Airport (DVO)', 
            time: '02:00 PM', 
            price: 6000,
            seats: 30, 
            hours: 1, 
            flightNo: '5J 561', 
            fareType: 'None',
            terminal: 'T2'
        },
        { 
            type: 'round', 
            from: 'Iloilo International Airport (ILO)', 
            to: 'Francisco Bangoy International Airport (CGY)', 
            time: '06:00 PM', 
            price: 6500,
            seats: 40, 
            hours: 1.5, 
            flightNo: '5J 562', 
            fareType: 'Promo Fare',
            terminal: 'T1'
        },
        { 
            type: 'oneway', 
            from: 'Ninoy Aquino International Airport (MNL)', 
            to: 'Davao International Airport (DVO)', 
            time: '10:00 AM', 
            price: 4000,
            seats: 60, 
            hours: 2, 
            flightNo: '5J 563', 
            fareType: 'None',
            terminal: 'T3'
        },
        { 
            type: 'oneway', 
            from: 'Mactan-Cebu International Airport (CEB)', 
            to: 'Iloilo International Airport (ILO)', 
            time: '04:00 PM', 
            price: 4500,
            seats: 45, 
            hours: 1, 
            flightNo: '5J 564', 
            fareType: 'Promo Fare',
            terminal: 'T2'
        },
        { 
            type: 'round', 
            from: 'Mactan-Cebu International Airport (CEB)', 
            to: 'Ninoy Aquino International Airport (MNL)', 
            time: '09:00 AM', 
            price: 8000,
            seats: 50, 
            hours: 1.5, 
            flightNo: '5J 565', 
            fareType: 'Promo Fare',
            terminal: 'T2'
        },
        { 
            type: 'round', 
            from: 'Davao International Airport (DVO)', 
            to: 'Mactan-Cebu International Airport (CEB)', 
            time: '03:00 PM', 
            price: 6250,
            seats: 35, 
            hours: 1, 
            flightNo: '5J 566', 
            fareType: 'None',
            terminal: 'T1'
        },
        { 
            type: 'oneway', 
            from: 'Iloilo International Airport (ILO)', 
            to: 'Ninoy Aquino International Airport (MNL)', 
            time: '05:00 PM', 
            price: 4750,
            seats: 40, 
            hours: 1.5, 
            flightNo: '5J 567', 
            fareType: 'Promo Fare',
            terminal: 'T3'
        },
        {
            type: 'oneway', 
            from: 'Davao International Airport (DVO)', 
            to: 'Ninoy Aquino International Airport (MNL)',
            time: '07:00 PM',
            price: 4200,
            seats: 55,
            hours: 2,
            flightNo: '5J 568',
            fareType: 'None',
            terminal: 'T2'
        },
    {
            type: 'oneway',
            from: 'Mactan-Cebu International Airport (CEB)',
            to: 'Ninoy Aquino International Airport (MNL)',
            time: '12:00 PM',
            price: 7800,
            seats: 50,
            hours: 1.5,
            flightNo: '5J 569',
            fareType: 'Promo Fare',
            terminal: 'T1'
    },
    {
            type: 'oneway',
            from: 'Francisco Bangoy International Airport (CGY)',
            to: 'Iloilo International Airport (ILO)',
            time: '09:30 AM',
            price: 6800,
            seats: 40,
            hours: 1.5,
            flightNo: '5J 570',
            fareType: 'Promo Fare',
            terminal: 'T3'
    },
    
        
    ];

   
    function generateDiscountForms() {
        const numPassengers = parseInt(document.getElementById('passengers').value, 10) || 1;
        discountForms.innerHTML = '';
        window.passengerDiscounts = new Array(numPassengers).fill({type: 'none', id: ''});

        for (let i = 0; i < numPassengers; i++) {
            const form = document.createElement('div');
            form.className = 'discount-form-group';
            form.innerHTML = `
                <div style="border: 2px solid #007bff; padding: 1.5rem; margin: 1.5rem 0; border-radius: 10px; background: linear-gradient(135deg, #e7f3ff, #cce7ff);">
                    <h4 style="margin-top: 0;">Passenger ${i + 1} - Discount Eligibility</h4>
                    
                    <div class="grid-container" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                        <!-- Student Discount -->
                        <div class="discount-section student-section">
                            <label for="student${i}" class="discount-label">
                                <input type="radio" name="discountType${i}" value="student" id="student${i}">
                                <span class="discount-text">🎓 Student (20% OFF)</span>
                            </label>
                            <div class="id-field-container" style="display: none;">
                                <input type="text" id="studentId${i}" placeholder="Student ID Number" maxlength="20" class="id-input student-id-input">
                                <small class="id-help">Valid school ID required at check-in</small>
                            </div>
                        </div>
                        
                        <!-- PWD Discount -->
                        <div class="discount-section pwd-section">
                            <label for="pwd${i}" class="discount-label">
                                <input type="radio" name="discountType${i}" value="pwd" id="pwd${i}">
                                <span class="discount-text">♿ PWD (20% OFF)</span>
                            </label>
                            <div class="id-field-container" style="display: none;">
                                <input type="text" id="pwdId${i}" placeholder="PWD ID Number" maxlength="20" class="id-input pwd-id-input">
                                <small class="id-help">Valid PWD ID required at check-in</small>
                            </div>
                        </div>
                    </div>
                    
                    
                    <div class="discount-section senior-section">
                        <label for="senior${i}" class="discount-label">
                            <input type="radio" name="discountType${i}" value="senior" id="senior${i}">
                            <span class="discount-text">👴 Senior Citizen (20% OFF)</span>
                        </label>
                        <div class="id-field-container" style="display: none;">
                            <input type="text" id="seniorId${i}" placeholder="Senior Citizen ID / OSCA ID" maxlength="20" class="id-input senior-id-input">
                            <small class="id-help">Valid Senior Citizen ID required (60+ years)</small>
                        </div>
                    </div>
                    
                    <!-- No Discount Option -->
                    <div class="discount-section none-section" style="margin-top: 1rem;">
                        <label for="none${i}" class="discount-label">
                            <input type="radio" name="discountType${i}" value="none" id="none${i}" checked>
                            <span class="discount-text">❌ No Discount</span>
                        </label>
                    </div>
                    
                    <div class="warning-box">
                        <strong>⚠️ Important:</strong> Please bring the original ID at check-in for verification. 
                        Only <strong>ONE discount type per passenger</strong> is allowed.
                    </div>
                </div>
            `;
            discountForms.appendChild(form);

        
            ['student', 'pwd', 'senior', 'none'].forEach(type => {
                const radio = document.getElementById(`${type}${i}`);
                if (radio) {
                    radio.addEventListener('change', (e) => {
                        const discountType = e.target.value;
                        
                        // Hide all ID field containers first
                        const idContainers = document.querySelectorAll(`#discountForms .id-field-container`);
                        idContainers.forEach(container => {
                            container.style.display = 'none';
                        });
                        
                        // Show relevant ID field container if discount selected
                        if (discountType !== 'none') {
                            const idContainer = document.querySelector(`input[id="${discountType}Id${i}"]`)?.closest('.id-field-container');
                            if (idContainer) {
                                idContainer.style.display = 'block';
                                const idInput = idContainer.querySelector('input');
                                if (idInput) {
                                    idInput.required = true;
                                    idInput.focus(); // Focus on ID field for better UX
                                }
                            }
                        }
                        
                        // Update tracking
                        window.passengerDiscounts[i] = { 
                            type: discountType === 'none' ? null : discountType, 
                            id: '' 
                        };
                    });
                }
            });

             
            ['studentId', 'pwdId', 'seniorId'].forEach(field => {
                const idInput = document.getElementById(`${field}${i}`);
                if (idInput) {
                    idInput.addEventListener('input', (e) => {
                        const discountType = field.replace('Id', '');
                        if (document.getElementById(`${discountType}${i}`).checked) {
                            window.passengerDiscounts[i] = { 
                                type: discountType, 
                                id: e.target.value.trim() 
                            };
                        }
                    });
                }
            });
        }
    }

    // Login functionality 
    loginBtn.addEventListener('click', () => {
        const gmail = gmailInput.value.trim();
        const password = passwordInput.value.trim();
        if (!gmail || !password) {
            loginMessage.textContent = 'Please enter both Gmail and password';
            loginMessage.style.color = 'red';
            return;
        }
        loginMessage.textContent = 'Login successful! Redirecting...';
        loginMessage.style.color = 'green';
        setTimeout(() => {
            loginPage.classList.add('hidden');
            welcomePage.classList.remove('hidden');
        }, 1000);
    });

    bookFlightBtn.addEventListener('click', () => {
        welcomePage.classList.add('hidden');
        bookingForm.classList.remove('hidden');
        showStep('bookingDetailsStep');
    });

    logoutBtn.addEventListener('click', () => {
        resetAllForms();
        welcomePage.classList.add('hidden');
        loginPage.classList.remove('hidden');
        loginMessage.textContent = '';
        gmailInput.value = '';
        passwordInput.value = '';
    });

    // Flight type toggle
    flightType.addEventListener('change', () => {
        if (flightType.value === 'round') {
            roundTripFields.classList.remove('hidden');
            oneWayFields.classList.add('hidden');
        } else {
            roundTripFields.classList.add('hidden');
            oneWayFields.classList.remove('hidden');
        }
    });

    // Price range update
    priceRange.addEventListener('input', () => {
        const maxPrice = parseInt(priceRange.value, 10);
        priceRangeValue.textContent = `₱0 - ${formatPHP(maxPrice)}`;
        if (document.getElementById('flightStep').classList.contains('active')) {
            displayFlights();
        }
    });

    // Search flights
    searchFlightBtn.addEventListener('click', () => {
        if (validateBookingDetails()) {
            showStep('flightStep');
            displayFlights();
        }
    });

    // Discount validation and submission
    submitDiscountBtn.addEventListener('click', () => {
        if (validateDiscounts()) {
            showStep('passengerStep');
            generatePassengerForms();
        }
    });

    submitPassengerBtn.addEventListener('click', () => {
        if (validatePassengerInfo()) {
            showStep('summaryStep');
            generateSummary();
        }
    });

    // Discount validation
    function validateDiscounts() {
        const numPassengers = parseInt(document.getElementById('passengers').value, 10) || 1;
        
        for (let i = 0; i < numPassengers; i++) {
            const selectedRadio = document.querySelector(`input[name="discountType${i}"]:checked`);
            const discountType = selectedRadio?.value;
            
            if (discountType && discountType !== 'none') {
                const idField = document.getElementById(`${discountType}Id${i}`);
                const idValue = idField?.value.trim();
                
                if (!idValue) {
                    alert(`Please provide ${discountType.toUpperCase()} ID for Passenger ${i + 1}`);
                    idField?.focus();
                    return false;
                }
                
                if (idValue.length < 5) {
                    alert(`Invalid ID format for Passenger ${i + 1}. Please enter a valid ${discountType.toUpperCase()} ID.`);
                    return false;
                }
                
                window.passengerDiscounts[i] = {type: discountType, id: idValue};
            } else {
                window.passengerDiscounts[i] = {type: null, id: ''};
            }
        }
        return true;
    }

    function generatePassengerForms() {
        const numPassengers = parseInt(document.getElementById('passengers').value, 10) || 1;
        passengerForms.innerHTML = '';
        for (let i = 0; i < numPassengers; i++) {
            const discount = window.passengerDiscounts[i];
            const discountInfo = discount.type && discount.type !== 'none' ? 
                `<div style="background: linear-gradient(135deg, #28a745, #20c997); color: white; padding: 0.8rem; border-radius: 8px; text-align: center; margin: 1rem 0;">
                    <strong>✅ ${discount.type.toUpperCase()} DISCOUNT (20% OFF)</strong><br>
                    <small>ID: ${discount.id || 'Not provided'}</small>
                </div>` : 
                `<p style="color: #6c757d;"><strong>No discount applied</strong></p>`;
                
            const form = document.createElement('div');
            form.className = 'form-group';
            form.innerHTML = `
                <h4>Passenger ${i + 1} ${discount.type && discount.type !== 'none' ? `(${discount.type.toUpperCase()})` : ''}</h4>
                ${discountInfo}
                <label for="passengerName${i}">Full Name</label>
                <input type="text" id="passengerName${i}" required>
                <label for="passengerEmail${i}">Email</label>
                <input type="email" id="passengerEmail${i}" required>
                <label for="passengerPassport${i}">Passport ID (optional)</label>
                <input type="text" id="passengerPassport${i}" placeholder="Passport number">
            `;
            passengerForms.appendChild(form);
        }
    }

    // Book now with discount calculation
    bookNowBtn.addEventListener('click', () => {
        if (window.selectedFlights.length === 0) {
            alert('No flights selected. Please go back and select your flights.');
            return;
        }
        
        window.bookingData = {
            selectedFlights: [...window.selectedFlights],
            passengers: parseInt(document.getElementById('passengers').value, 10) || 1,
            flightType: document.getElementById('flightType').value,
            bookingDate: new Date().toLocaleString('en-PH', { 
                timeZone: 'Asia/Manila',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true 
            }),
            bookingId: 'AL' + Date.now().toString().slice(-6),
            passengerDetails: [],
            passengerDiscounts: [...window.passengerDiscounts],
            currency: 'PHP'
        };

        for (let i = 0; i < window.bookingData.passengers; i++) {
            const name = document.getElementById(`passengerName${i}`)?.value || '';
            const email = document.getElementById(`passengerEmail${i}`)?.value || '';
            const passport = document.getElementById(`passengerPassport${i}`)?.value || 'N/A';
            const discount = window.bookingData.passengerDiscounts[i];
            if (name && email) {
                window.bookingData.passengerDetails.push({ name, email, passport, discount });
            }
        }

        const flightTotal = window.selectedFlights.reduce((sum, flight) => sum + flight.price, 0);
        let totalCost = 0;
        let discountAmount = 0;
        
        for (let i = 0; i < window.bookingData.passengers; i++) {
            const hasDiscount = window.bookingData.passengerDiscounts[i].type && window.bookingData.passengerDiscounts[i].type !== 'none';
            const passengerPrice = hasDiscount ? flightTotal * 0.8 : flightTotal;
            totalCost += passengerPrice;
            if (hasDiscount) discountAmount += flightTotal * 0.2;
        }
        
        window.bookingData.totalCost = totalCost;
        window.bookingData.flightTotal = flightTotal;
        window.bookingData.discountAmount = discountAmount;

        showStep('receiptStep');
        generateReceipt();
    });

    // Back button handlers
    backToWelcomeBtn.addEventListener('click', () => {
        bookingForm.classList.add('hidden');
        welcomePage.classList.remove('hidden');
        resetBookingDetails();
    });

    backToBookingDetailsBtn.addEventListener('click', () => {
        showStep('bookingDetailsStep');
        resetFlightSelections();
    });

    backToFlightStepDiscountBtn.addEventListener('click', () => {
        showStep('flightStep');
        discountForms.innerHTML = '';
    });

    backToDiscountStepBtn.addEventListener('click', () => {
        showStep('discountStep');
        passengerForms.innerHTML = '';
        generateDiscountForms();
    });

    backToPassengerStepBtn.addEventListener('click', () => {
        showStep('passengerStep');
        generatePassengerForms();
    });

    if (backToSummaryBtn) {
        backToSummaryBtn.addEventListener('click', () => {
            showStep('summaryStep');
        });
    }

    // Receipt actions
    if (printReceiptBtn) {
        printReceiptBtn.addEventListener('click', () => {
            const receiptContent = receiptDetails.innerHTML;
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <html>
                    <head><title>Flight Receipt - AirLines (PHP)</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        .receipt-container { max-width: 600px; margin: 0 auto; }
                        .receipt-header { text-align: center; border-bottom: 2px solid #007bff; padding-bottom: 20px; }
                        .receipt-section { margin: 20px 0; }
                        .total-amount { font-size: 1.5em; font-weight: bold; color: #28a745; }
                        .ticket { border: 1px solid #007bff; padding: 15px; margin: 10px 0; background: #f8f9fa; border-radius: 5px; }
                    </style>
                    </head>
                    <body>${receiptContent}</body>
                </html>
            `);
            printWindow.document.close();
            printWindow.print();
        });
    }

    if (downloadPDFBtn) {
        downloadPDFBtn.addEventListener('click', () => {
            alert('PDF download feature would generate a downloadable PDF file.\nFor now, please use Print → Save as PDF.');
            if (printReceiptBtn) printReceiptBtn.click();
        });
    }

    if (newBookingBtn) {
        newBookingBtn.addEventListener('click', () => {
            resetAllForms();
            bookingForm.classList.add('hidden');
            welcomePage.classList.remove('hidden');
        });
    }

    function displayFlights() {
        const flightTypeValue = document.getElementById('flightType').value;
        const departDate = flightTypeValue === 'round' ? document.getElementById('departDate').value : document.getElementById('departDateOneWay').value;
        const returnDate = document.getElementById('returnDate')?.value;
        const flightFrom = document.getElementById('flightFrom').value;
        const flightTo = document.getElementById('flightTo').value;
        const maxPrice = parseInt(priceRange.value, 10);

        flightList.innerHTML = '';

        let filteredDepartFlights = flightSchedules.filter(flight => 
            flight.type === flightTypeValue &&
            flight.from === flightFrom &&
            flight.to === flightTo &&
            flight.price <= maxPrice
        );

        let filteredReturnFlights = [];
        if (flightTypeValue === 'round' && returnDate) {
            filteredReturnFlights = flightSchedules.filter(flight =>
                flight.type === 'round' &&
                flight.from === flightTo &&
                flight.to === flightFrom &&
                flight.price <= maxPrice
            );
        }

        let suggestedDepartFlights = [];
        let suggestedReturnFlights = [];
        if (filteredDepartFlights.length === 0) {
            suggestedDepartFlights = flightSchedules.filter(flight =>
                flight.type === flightTypeValue &&
                flight.price <= maxPrice
            );
        }
        if (flightTypeValue === 'round' && filteredReturnFlights.length === 0) {
            suggestedReturnFlights = flightSchedules.filter(flight =>
                flight.type === 'round' &&
                flight.price <= maxPrice
            );
        }

        const departFlights = filteredDepartFlights.length > 0 ? filteredDepartFlights : suggestedDepartFlights;
        const returnFlights = filteredReturnFlights.length > 0 ? filteredReturnFlights : suggestedReturnFlights;

        if (departFlights.length === 0) {
            flightList.innerHTML = '<p>No departure flights available within the selected price range.</p>';
            return;
        }

        if (departFlights.length > 0) {
            const departHeader = document.createElement('h4');
            departHeader.textContent = filteredDepartFlights.length > 0 
                ? `Departing Flights (${flightFrom} to ${flightTo} on ${departDate})`
                : `Suggested Departing Flights (on ${departDate})`;
            flightList.appendChild(departHeader);
            
            departFlights.forEach(flight => {
                flight.departDate = departDate;
                const div = document.createElement('div');
                div.className = 'flight-result';
                const isSelected = window.selectedDepartFlight && window.selectedDepartFlight.flightNo === flight.flightNo;
                const buttonText = isSelected ? '✓ Depart Selected' : 'Select Departure';
                const buttonDisabled = isSelected;
                
                div.innerHTML = `
                    <p><strong>Time:</strong> ${flight.time}</p>
                    <p><strong>From:</strong> ${flight.from}</p>
                    <p><strong>To:</strong> ${flight.to}</p>
                    <p><strong>Date:</strong> ${departDate}</p>
                    <p><strong>Price (per passenger):</strong> ${formatPHP(flight.price)}</p>
                    <p><strong>Seats Available:</strong> ${flight.seats}</p>
                    <p><strong>Hours:</strong> ${flight.hours}</p>
                    <p><strong>Flight No:</strong> ${flight.flightNo}</p>
                    <p><strong>Fare Type:</strong> ${flight.fareType}</p>
                    <p><strong>Terminal:</strong> ${flight.terminal}</p>
                    <button class="selectFlight depart-flight" data-flight='${JSON.stringify(flight)}' ${buttonDisabled ? 'disabled' : ''}>${buttonText}</button>
                `;
                flightList.appendChild(div);
            });
        }

        if (flightTypeValue === 'round' && returnFlights.length > 0 && returnDate) {
            const returnHeader = document.createElement('h4');
            returnHeader.textContent = filteredReturnFlights.length > 0 
                ? `Return Flights (${flightTo} to ${flightFrom} on ${returnDate})`
                : `Suggested Return Flights (on ${returnDate})`;
            returnHeader.style.marginTop = '2rem';
            flightList.appendChild(returnHeader);
            
            returnFlights.forEach(flight => {
                flight.returnDate = returnDate;
                const div = document.createElement('div');
                div.className = 'flight-result';
                const isSelected = window.selectedReturnFlight && window.selectedReturnFlight.flightNo === flight.flightNo;
                const buttonText = isSelected ? '✓ Return Selected' : 'Select Return';
                const buttonDisabled = isSelected || !window.selectedDepartFlight;
                
                div.innerHTML = `
                    <p><strong>Time:</strong> ${flight.time}</p>
                    <p><strong>From:</strong> ${flight.from}</p>
                    <p><strong>To:</strong> ${flight.to}</p>
                    <p><strong>Date:</strong> ${returnDate}</p>
                    <p><strong>Price (per passenger):</strong> ${formatPHP(flight.price)}</p>
                    <p><strong>Seats Available:</strong> ${flight.seats}</p>
                    <p><strong>Hours:</strong> ${flight.hours}</p>
                    <p><strong>Flight No:</strong> ${flight.flightNo}</p>
                    <p><strong>Fare Type:</strong> ${flight.fareType}</p>
                    <p><strong>Terminal:</strong> ${flight.terminal}</p>
                    <button class="selectFlight return-flight" data-flight='${JSON.stringify(flight)}' ${buttonDisabled ? 'disabled' : ''}>${buttonText}</button>
                `;
                flightList.appendChild(div);
            });
        }

        document.querySelectorAll('.selectFlight').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const selectedFlight = JSON.parse(button.dataset.flight);
                const flightTypeValue = document.getElementById('flightType').value;
                
                if (flightTypeValue === 'round') {
                    const isReturnFlight = button.classList.contains('return-flight');
                    
                    if (isReturnFlight) {
                        if (!window.selectedDepartFlight) {
                            alert('Please select a departure flight first.');
                            return;
                        }
                        window.selectedReturnFlight = selectedFlight;
                        window.selectedFlights = [window.selectedDepartFlight, window.selectedReturnFlight];
                        showStep('discountStep');
                        generateDiscountForms();
                        alert('Both flights selected! Now apply discounts for eligible passengers.');
                    } else {
                        window.selectedDepartFlight = selectedFlight;
                        window.selectedFlights = [selectedFlight];
                        displayFlights();
                        alert('Departure flight selected! Now please select your return flight.');
                    }
                } else {
                    window.selectedFlights = [selectedFlight];
                    window.selectedDepartFlight = selectedFlight;
                    showStep('discountStep');
                    generateDiscountForms();
                    alert('Flight selected! Now apply discounts for eligible passengers.');
                }
            });
        });
    }

    function generateSummary() {
        const flightTypeValue = document.getElementById('flightType').value;
        const numPassengers = parseInt(document.getElementById('passengers').value, 10) || 1;
        
        let summaryHTML = '<h4>✈️ Flight Information</h4>';
        
        if (window.selectedFlights.length > 0) {
            window.selectedFlights.forEach((flight, index) => {
                const isReturn = flightTypeValue === 'round' && index === 1;
                summaryHTML += `
                    <div style="border: 1px solid #007bff; padding: 1rem; margin: 1rem 0; border-radius: 5px; background: #e7f3ff;">
                        <h5>${isReturn ? '🛬 Return' : '✈️ Depart'} Flight</h5>
                        <p><strong>From:</strong> ${flight.from}</p>
                        <p><strong>To:</strong> ${flight.to}</p>
                        <p><strong>Date:</strong> ${isReturn ? (flight.returnDate || '') : (flight.departDate || '')}</p>
                        <p><strong>Time:</strong> ${flight.time}</p>
                        <p><strong>Base Price per passenger:</strong> ${formatPHP(flight.price)}</p>
                        <p><strong>Flight No:</strong> ${flight.flightNo}</p>
                        <p><strong>Terminal:</strong> ${flight.terminal}</p>
                        <p><strong>Fare Type:</strong> ${flight.fareType}</p>
                    </div>
                `;
            });
        }

        const flightTotal = window.selectedFlights.reduce((sum, flight) => sum + flight.price, 0);
        let totalCost = 0;
        let discountAmount = 0;

        summaryHTML += '<h4>👥 Passenger Details & Pricing</h4>';
        for (let i = 0; i < numPassengers; i++) {
            const name = document.getElementById(`passengerName${i}`)?.value || '';
            const email = document.getElementById(`passengerEmail${i}`)?.value || '';
            const passport = document.getElementById(`passengerPassport${i}`)?.value || 'N/A';
            const discount = window.passengerDiscounts[i];
            const hasDiscount = discount.type && discount.type !== 'none';
            const originalPrice = flightTotal;
            const discountedPrice = hasDiscount ? originalPrice * 0.8 : originalPrice;
            totalCost += discountedPrice;
            if (hasDiscount) discountAmount += originalPrice * 0.2;

            if (name && email) {
                const discountBox = hasDiscount ? 
                    `<div style="background: linear-gradient(135deg, #28a745, #20c997); color: white; padding: 0.5rem; border-radius: 5px; text-align: center; margin: 0.5rem 0;">
                        <strong>🎉 20% ${discount.type.toUpperCase()} DISCOUNT!</strong><br>
                        <small>ID: ${discount.id} | Save ${formatPHP(originalPrice * 0.2)}</small>
                    </div>` : 
                    `<p><strong>Discount:</strong> None</p>`;

                summaryHTML += `
                    <div style="border: 1px solid #ddd; padding: 1rem; margin: 1rem 0; border-radius: 5px; background: #f9f9f9;">
                        <p><strong>Passenger ${i + 1}:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Passport ID:</strong> ${passport}</p>
                        ${discountBox}
                        <p><strong>Original Price:</strong> ${formatPHP(originalPrice)}</p>
                        <p><strong>Final Price:</strong> <strong>${formatPHP(discountedPrice)}</strong></p>
                    </div>
                `;
            }
        }

        const totalBeforeDiscount = flightTotal * numPassengers;
        summaryHTML += `
            <div style="background: linear-gradient(135deg, #007bff, #0056b3); color: white; padding: 1.5rem; border-radius: 10px; margin: 2rem 0; text-align: center;">
                <h3>💰 FINAL PRICING SUMMARY (PHP)</h3>
                <p><strong>Total before discounts:</strong> ${formatPHP(totalBeforeDiscount)}</p>
                <p><strong>🎉 Total Discount:</strong> ${formatPHP(discountAmount)}</p>
                <hr style="border: 1px solid white;">
                <p style="font-size: 2em; margin: 0;"><strong>${formatPHP(totalCost)}</strong></p>
                <small>All prices in Philippine Pesos (₱)</small>
            </div>
        `;

        summaryDetails.innerHTML = summaryHTML;
    }

    function generateReceipt() {
        if (!window.bookingData) return;

        const { selectedFlights, passengers, totalCost, bookingDate, bookingId, passengerDetails, flightType, flightTotal, discountAmount } = window.bookingData;
        
        let receiptHTML = `
            <div class="receipt-header">
                <h2>✈️ AirLines</h2>
                <p><strong>Booking Confirmation & E-Ticket</strong></p>
                <p><strong>Booking ID:</strong> ${bookingId}</p>
                <p><strong>Date:</strong> ${bookingDate} (PH Time)</p>
                <p><strong>Currency:</strong> Philippine Pesos (₱)</p>
                <hr>
            </div>
            
            <div class="receipt-section">
                <h3>🎯 Flight Details</h3>
        `;

        selectedFlights.forEach((flight, index) => {
            const isReturn = flightType === 'round' && index === 1;
            receiptHTML += `
                <div class="ticket">
                    <h4>${isReturn ? '🛬 Return Flight' : '✈️ Departure Flight'}</h4>
                    <p><strong>Flight No:</strong> ${flight.flightNo}</p>
                    <p><strong>Route:</strong> ${flight.from} → ${flight.to}</p>
                    <p><strong>Date:</strong> ${isReturn ? (flight.returnDate || '') : (flight.departDate || '')}</p>
                    <p><strong>Time:</strong> ${flight.time}</p>
                    <p><strong>Duration:</strong> ${flight.hours} hours</p>
                    <p><strong>Terminal:</strong> ${flight.terminal}</p>
                    <p><strong>Fare Type:</strong> ${flight.fareType}</p>
                    <p><strong>Base Price per passenger:</strong> ${formatPHP(flight.price)}</p>
                </div>
            `;
        });

        const totalBeforeDiscount = flightTotal * passengers;
        let discountedPassengers = passengerDetails.filter(p => p.discount && p.discount.type && p.discount.type !== 'none').length;

        receiptHTML += `
            </div>
            
            <div class="receipt-section">
                <h3>💰 Payment Summary (Philippine Pesos)</h3>
                <div class="payment-breakdown">
                    <p><strong>Base Flight Cost per passenger:</strong> ${formatPHP(flightTotal)}</p>
                    <p><strong>Number of Passengers:</strong> ${passengers}</p>
                    <p><strong>Subtotal before discounts:</strong> ${formatPHP(totalBeforeDiscount)}</p>
                    ${discountAmount > 0 ? `
                        <p style="color: #28a745; font-weight: bold;">
                            <strong>🎉 20% DISCOUNT:</strong> ${discountedPassengers} qualifying passenger(s) 
                            <br><small>(Student/PWD/Senior Citizen)</small>
                        </p>
                        <p style="color: #28a745; font-size: 1.2em;"><strong>Discount Amount: ${formatPHP(discountAmount)}</strong></p>
                    ` : ''}
                    <hr style="border: 2px solid #007bff;">
                    <div style="text-align: center; padding: 1rem; background: #d4edda; border-radius: 8px; margin: 1rem 0;">
                        <h3 style="color: #155724; margin: 0;">FINAL TOTAL</h3>
                        <p style="font-size: 2em; color: #28a745; margin: 0.5rem 0; font-weight: bold;">${formatPHP(totalCost)}</p>
                        <small>All amounts in Philippine Pesos (₱)</small>
                    </div>
                </div>
                <div style="background: linear-gradient(135deg, #28a745, #20c997); color: white; padding: 1rem; text-align: center; border-radius: 8px; margin-top: 1rem;">
                    <strong>✅ BOOKING CONFIRMED!</strong><br>
                    <small>Please present valid ID for discount verification at check-in.</small>
                </div>
            </div>
            
            <div class="receipt-section">
                <h3>👥 Passenger Information</h3>
        `;

        passengerDetails.forEach((passenger, index) => {
            const discount = window.passengerDiscounts[index];
            const discountInfo = discount.type && discount.type !== 'none' ? 
                `✅ 20% ${discount.type.toUpperCase()} DISCOUNT<br>ID: ${discount.id}<br>Valid ID required at check-in` : 
                'None';
                
            receiptHTML += `
                <div class="ticket">
                    <p><strong>Passenger ${index + 1}:</strong> ${passenger.name}</p>
                    <p><strong>Email:</strong> ${passenger.email}</p>
                    <p><strong>Passport ID:</strong> ${passenger.passport}</p>
                    <p><strong>Discount:</strong> ${discountInfo}</p>
                </div>
            `;
        });

        receiptHTML += `
            </div>
            <div class="receipt-footer">
                <hr>
                <p><em>Present this receipt and valid government ID at check-in counter.</em></p>
                <p><strong>Customer Service: 09465179335 | sccairlines@example.com</strong></p>
                <p><strong>All transactions in Philippine Pesos (₱)</strong></p>
                <p>Thank you for flying with SCC Airlines! Safe travels! ✈️</p>
            </div>
        `;

        receiptDetails.innerHTML = receiptHTML;
    }

    // Utility functions
    function showStep(stepId) {
        document.querySelectorAll('.step-content').forEach(step => {
            step.classList.remove('active');
            step.classList.add('hidden');
        });
        
        document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
        
        const selectedStep = document.getElementById(stepId);
        if (selectedStep) {
            selectedStep.classList.remove('hidden');
            selectedStep.classList.add('active');
        }
        
        const steps = ['bookingDetailsStep', 'flightStep', 'discountStep', 'passengerStep', 'summaryStep', 'receiptStep'];
        const stepIndex = steps.indexOf(stepId) + 1;
        for (let i = 1; i <= stepIndex; i++) {
            document.querySelectorAll('.step')[i-1].classList.add('active');
        }
        
        if (stepId === 'bookingDetailsStep') {
            resetFlightSelections();
        } else if (stepId === 'discountStep') {
            generateDiscountForms();
        }
    }

    function resetAllForms() {
        window.selectedDepartFlight = null;
        window.selectedReturnFlight = null;
        window.selectedFlights = [];
        window.passengerDiscounts = [];
        window.bookingData = null;
        
        document.querySelectorAll('.step-content').forEach(step => {
            step.classList.remove('active');
            step.classList.add('hidden');
        });
        
        document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
        
        ['flightFrom', 'flightTo', 'flightType', 'passengers'].forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.value = id === 'flightType' ? 'round' : id === 'passengers' ? '1' : '';
            }
        });
        ['departDate', 'returnDate', 'departDateOneWay'].forEach(id => {
            const element = document.getElementById(id);
            if (element) element.value = '';
        });
        
        flightList.innerHTML = '';
        discountForms.innerHTML = '';
        passengerForms.innerHTML = '';
        summaryDetails.innerHTML = '';
        if (priceRange) priceRange.value = 10000;
        if (priceRangeValue) priceRangeValue.textContent = '₱0 - ₱10,000';
        
        if (roundTripFields) roundTripFields.classList.remove('hidden');
        if (oneWayFields) oneWayFields.classList.add('hidden');
    }

    function resetBookingDetails() {
        window.selectedDepartFlight = null;
        window.selectedReturnFlight = null;
        window.selectedFlights = [];
        window.passengerDiscounts = [];
        window.bookingData = null;
        flightList.innerHTML = '';
        discountForms.innerHTML = '';
        passengerForms.innerHTML = '';
        summaryDetails.innerHTML = '';
    }

    function resetFlightSelections() {
        window.selectedDepartFlight = null;
        window.selectedReturnFlight = null;
        window.selectedFlights = [];
        window.passengerDiscounts = [];
        flightList.innerHTML = '';
    }

    function validateBookingDetails() {
        const flightFrom = document.getElementById('flightFrom')?.value.trim();
        const flightTo = document.getElementById('flightTo')?.value;
        const flightTypeValue = document.getElementById('flightType')?.value;
        const departDate = flightTypeValue === 'round' ? document.getElementById('departDate')?.value : document.getElementById('departDateOneWay')?.value;
        const returnDate = flightTypeValue === 'round' ? document.getElementById('returnDate')?.value : '';
        const passengers = parseInt(document.getElementById('passengers')?.value, 10);

        if (!flightFrom || !flightTo || flightFrom === flightTo || !departDate || 
            (flightTypeValue === 'round' && !returnDate) || !passengers || passengers < 1) {
            alert('Please fill all required booking details correctly.');
            return false;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const departDateObj = new Date(departDate);
        if (departDateObj < today) {
            alert('Departure date cannot be in the past.');
            return false;
        }
        if (flightTypeValue === 'round') {
            const returnDateObj = new Date(returnDate);
            if (returnDateObj <= departDateObj) {
                alert('Return date must be after departure date.');
                return false;
            }
        }

        return true;
    }

    function validatePassengerInfo() {
        const numPassengers = parseInt(document.getElementById('passengers').value, 10) || 1;
        for (let i = 0; i < numPassengers; i++) {
            const name = document.getElementById(`passengerName${i}`)?.value.trim();
            const email = document.getElementById(`passengerEmail${i}`)?.value.trim();

            if (!name) {
                alert(`Please enter the name for Passenger ${i + 1}.`);
                return false;
            }
            if (!email || !email.includes('@')) {
                alert(`Please enter a valid email for Passenger ${i + 1}.`);
                return false;
            }
        }
        return true;
    }

    function setMinDate() {
        const today = new Date().toISOString().split('T')[0];
        document.querySelectorAll('input[type="date"]').forEach(input => {
            input.min = today;
        });
    }

   
    priceRangeValue.textContent = '₱0 - ₱10,000';
});