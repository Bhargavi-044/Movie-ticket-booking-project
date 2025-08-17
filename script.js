// Global variables
let isLoggedIn = false;
let currentAdmin = '';
let bookedTickets = [];
let totalSeatsBooked = 0;

// DOM elements
const loginSection = document.getElementById('loginSection');
const dashboard = document.getElementById('dashboard');
const userInfo = document.getElementById('userInfo');
const adminNameSpan = document.getElementById('adminName');
const loginForm = document.getElementById('loginForm');
const bookingForm = document.getElementById('bookingForm');
const bookingsTableBody = document.getElementById('bookingsTableBody');
const totalSeatsSpan = document.getElementById('totalSeats');
const bookingModal = document.getElementById('bookingModal');
const modalBody = document.getElementById('modalBody');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in (from localStorage)
    checkLoginStatus();
    
    // Add form event listeners
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBooking);
    }
    
    // Load existing bookings from localStorage
    loadBookingsFromStorage();
});

// Check login status from localStorage
function checkLoginStatus() {
    const savedLogin = localStorage.getItem('movieBookingLogin');
    if (savedLogin) {
        const loginData = JSON.parse(savedLogin);
        if (loginData.isLoggedIn && loginData.adminName) {
            currentAdmin = loginData.adminName;
            isLoggedIn = true;
            showDashboard();
        }
    }
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(loginForm);
    const adminName = formData.get('adminName');
    const adminPassword = formData.get('adminPassword');
    
    // Check credentials (same as Java backend)
    if (adminName === 'Bhargavi' && adminPassword === '123456') {
        currentAdmin = adminName;
        isLoggedIn = true;
        
        // Save login status to localStorage
        localStorage.setItem('movieBookingLogin', JSON.stringify({
            isLoggedIn: true,
            adminName: adminName
        }));
        
        showDashboard();
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Access Denied! Please try again.', 'error');
        // Clear password field
        document.getElementById('adminPassword').value = '';
    }
}

// Handle booking form submission
function handleBooking(event) {
    event.preventDefault();
    
    const formData = new FormData(bookingForm);
    
    // Validate movie name (only alphabets and spaces)
    const movieName = formData.get('movieName');
    if (!movieName.match(/^[a-zA-Z ]+$/)) {
        showNotification('Invalid movie name! Movie name should only contain alphabets.', 'error');
        return;
    }
    
    // Validate language (only alphabets and spaces)
    const language = formData.get('language');
    if (!language.match(/^[a-zA-Z ]+$/)) {
        showNotification('Invalid language! Language should only contain alphabets.', 'error');
        return;
    }
    
    // Create ticket object
    const ticket = {
        id: Date.now(), // Unique ID for each ticket
        movieName: movieName,
        language: language,
        type: formData.get('movieType'),
        showTime: formData.get('showTime'),
        ticketType: formData.get('ticketType'),
        numSeats: parseInt(formData.get('numSeats')),
        bookingDate: new Date().toLocaleString()
    };
    
    // Add ticket to bookings
    bookedTickets.push(ticket);
    totalSeatsBooked += ticket.numSeats;
    
    // Save to localStorage
    saveBookingsToStorage();
    
    // Show booking summary
    showBookingSummary(ticket);
    
    // Reset form
    bookingForm.reset();
    
    // Refresh bookings table
    refreshBookingsTable();
    
    showNotification('Ticket booked successfully!', 'success');
}

// Show dashboard after successful login
function showDashboard() {
    loginSection.style.display = 'none';
    dashboard.style.display = 'block';
    userInfo.style.display = 'flex';
    adminNameSpan.textContent = `Welcome, ${currentAdmin}!`;
    
    // Load and display existing bookings
    refreshBookingsTable();
}

// Logout function
function logout() {
    isLoggedIn = false;
    currentAdmin = '';
    
    // Clear localStorage
    localStorage.removeItem('movieBookingLogin');
    
    // Show login section
    dashboard.style.display = 'none';
    userInfo.style.display = 'none';
    loginSection.style.display = 'flex';
    
    // Clear forms
    loginForm.reset();
    bookingForm.reset();
    
    showNotification('Logged out successfully!', 'info');
}

// Show booking summary modal
function showBookingSummary(ticket) {
    const cost = calculateCost(ticket.ticketType, ticket.numSeats);
    
    modalBody.innerHTML = `
        <div class="booking-summary">
            <h4>🎬 BOOKING SUMMARY 🎬</h4>
            <div class="booking-detail">
                <span class="label">Movie Name:</span>
                <span class="value">${ticket.movieName}</span>
            </div>
            <div class="booking-detail">
                <span class="label">Language:</span>
                <span class="value">${ticket.language}</span>
            </div>
            <div class="booking-detail">
                <span class="label">Movie Type:</span>
                <span class="value">${ticket.type}</span>
            </div>
            <div class="booking-detail">
                <span class="label">Show Time:</span>
                <span class="value">${ticket.showTime}</span>
            </div>
            <div class="booking-detail">
                <span class="label">Ticket Type:</span>
                <span class="value">${ticket.ticketType}</span>
            </div>
            <div class="booking-detail">
                <span class="label">Number of Seats:</span>
                <span class="value">${ticket.numSeats}</span>
            </div>
            <div class="booking-detail">
                <span class="label">Total Cost:</span>
                <span class="value total">₹${cost.toFixed(2)}</span>
            </div>
            <div class="booking-detail">
                <span class="label">Booking Date:</span>
                <span class="value">${ticket.bookingDate}</span>
            </div>
        </div>
        <div style="text-align: center; margin-top: 20px; color: #2ed573; font-weight: 600;">
            ✅ Enjoy your movie experience! 🍿
        </div>
    `;
    
    bookingModal.style.display = 'flex';
}

// Close modal
function closeModal() {
    bookingModal.style.display = 'none';
}

// Calculate ticket cost (same logic as Java backend)
function calculateCost(ticketType, numSeats) {
    let costPerSeat = 0;
    switch (ticketType) {
        case 'Standard':
            costPerSeat = 100;
            break;
        case 'Premium':
            costPerSeat = 200;
            break;
        default:
            costPerSeat = 100;
    }
    return costPerSeat * numSeats;
}

// Refresh bookings table
function refreshBookingsTable() {
    if (bookedTickets.length === 0) {
        bookingsTableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-ticket-alt" style="font-size: 2rem; color: #ddd; margin-bottom: 10px; display: block;"></i>
                    <br>No tickets have been booked yet!
                </td>
            </tr>
        `;
    } else {
        bookingsTableBody.innerHTML = bookedTickets.map((ticket, index) => {
            const cost = calculateCost(ticket.ticketType, ticket.numSeats);
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td>${ticket.movieName}</td>
                    <td>${ticket.language}</td>
                    <td>${ticket.type}</td>
                    <td>${ticket.showTime}</td>
                    <td>${ticket.ticketType}</td>
                    <td>${ticket.numSeats}</td>
                    <td>₹${cost.toFixed(2)}</td>
                </tr>
            `;
        }).join('');
    }
    
    // Update total seats
    totalSeatsSpan.textContent = totalSeatsBooked;
}

// Refresh bookings (reload from storage)
function refreshBookings() {
    loadBookingsFromStorage();
    refreshBookingsTable();
    showNotification('Bookings refreshed!', 'info');
}

// Export bookings to CSV
function exportBookings() {
    if (bookedTickets.length === 0) {
        showNotification('No bookings to export!', 'warning');
        return;
    }
    
    // Create CSV content
    let csvContent = 'No.,Movie Name,Language,Movie Type,Show Time,Ticket Type,Seats,Total (₹),Booking Date\n';
    
    bookedTickets.forEach((ticket, index) => {
        const cost = calculateCost(ticket.ticketType, ticket.numSeats);
        csvContent += `${index + 1},"${ticket.movieName}","${ticket.language}","${ticket.type}","${ticket.showTime}","${ticket.ticketType}",${ticket.numSeats},${cost.toFixed(2)},"${ticket.bookingDate}"\n`;
    });
    
    // Add summary row
    csvContent += `\nTotal seats booked,${totalSeatsBooked}\n`;
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `movie_bookings_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('Bookings exported successfully!', 'success');
}

// Save bookings to localStorage
function saveBookingsToStorage() {
    localStorage.setItem('movieBookings', JSON.stringify({
        tickets: bookedTickets,
        totalSeats: totalSeatsBooked
    }));
}

// Load bookings from localStorage
function loadBookingsFromStorage() {
    const savedBookings = localStorage.getItem('movieBookings');
    if (savedBookings) {
        const data = JSON.parse(savedBookings);
        bookedTickets = data.tickets || [];
        totalSeatsBooked = data.totalSeats || 0;
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Get notification color based on type
function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#2ed573';
        case 'error': return '#ff4757';
        case 'warning': return '#ffa502';
        default: return '#3742fa';
    }
}

// Add slideInRight animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        margin-left: auto;
        opacity: 0.8;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target === bookingModal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && bookingModal.style.display === 'flex') {
        closeModal();
    }
});

// Form validation helpers
function validateAlphabetsOnly(input) {
    return input.match(/^[a-zA-Z ]+$/);
}

// Add input validation for movie name and language
document.addEventListener('DOMContentLoaded', function() {
    const movieNameInput = document.getElementById('movieName');
    const languageInput = document.getElementById('language');
    
    if (movieNameInput) {
        movieNameInput.addEventListener('input', function() {
            if (this.value && !validateAlphabetsOnly(this.value)) {
                this.style.borderColor = '#ff4757';
                this.title = 'Only alphabets and spaces are allowed';
            } else {
                this.style.borderColor = '#e1e5e9';
                this.title = '';
            }
        });
    }
    
    if (languageInput) {
        languageInput.addEventListener('input', function() {
            if (this.value && !validateAlphabetsOnly(this.value)) {
                this.style.borderColor = '#ff4757';
                this.title = 'Only alphabets and spaces are allowed';
            } else {
                this.style.borderColor = '#e1e5e9';
                this.title = '';
            }
        });
    }
}); 