# Movie Ticket Booking System - Frontend

A modern, responsive web frontend for the Movie Ticket Booking System built with HTML, CSS, and JavaScript.

## 🎬 Features

### Core Functionality
- **Admin Authentication**: Secure login system with credentials validation
- **Ticket Booking**: Complete ticket booking form with validation
- **Booking Management**: View all bookings in an organized table format
- **Data Persistence**: Local storage for maintaining booking data
- **Export Functionality**: Download bookings as CSV file

### User Experience
- **Modern UI/UX**: Beautiful gradient design with glassmorphism effects
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Real-time Validation**: Form validation with visual feedback
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Notification System**: Toast notifications for user feedback

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software installation required

### Installation
1. Download all the frontend files to your project directory
2. Open `index.html` in your web browser
3. The application will load automatically

### Files Structure
```
Project/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
├── README.md           # This documentation file
└── [Java Backend Files]
    ├── Movie.java
    ├── MovieTicketBooking.java
    ├── MovieType.java
    ├── ShowTime.java
    └── Ticket.java
```

## 🔐 Login Credentials

**Admin Login:**
- Username: `Bhargavi`
- Password: `123456`

*Note: These are the same credentials used in the Java backend*

## 📱 How to Use

### 1. Login
- Open the application in your browser
- Enter the admin credentials
- Click "Login" to access the dashboard

### 2. Book a Ticket
- Fill in the movie details:
  - Movie Name (alphabets only)
  - Language (alphabets only)
  - Movie Type (select from dropdown)
  - Show Time (time picker)
  - Ticket Type (Standard ₹100 or Premium ₹200)
  - Number of Seats (1-10)
- Click "Book Ticket" to complete the booking
- View the booking summary in the modal

### 3. View All Bookings
- All bookings are displayed in a table format
- Use "Refresh" button to reload data
- Use "Export" button to download bookings as CSV
- Total seats booked is shown at the bottom

### 4. Logout
- Click the logout button in the top-right corner
- You'll be redirected to the login screen

## 🎨 Design Features

### Visual Elements
- **Gradient Background**: Beautiful purple-blue gradient
- **Glassmorphism**: Semi-transparent cards with backdrop blur
- **Modern Typography**: Clean, readable fonts
- **Icon Integration**: Font Awesome icons throughout the interface
- **Color Scheme**: Professional color palette with proper contrast

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Grid Layout**: Flexible grid system that adapts to screen size
- **Touch Friendly**: Large buttons and touch targets
- **Cross Browser**: Compatible with all modern browsers

### Animations
- **Smooth Transitions**: Hover effects and state changes
- **Loading States**: Visual feedback during operations
- **Modal Animations**: Smooth modal open/close transitions
- **Hover Effects**: Interactive elements with subtle animations

## 🔧 Technical Details

### Frontend Technologies
- **HTML5**: Semantic markup and modern structure
- **CSS3**: Advanced styling with Flexbox and Grid
- **JavaScript ES6+**: Modern JavaScript with async operations
- **Local Storage**: Client-side data persistence
- **Responsive Design**: Mobile-first approach

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Features
- **Optimized CSS**: Efficient selectors and minimal reflows
- **Event Delegation**: Efficient event handling
- **Lazy Loading**: Resources loaded on demand
- **Minimal Dependencies**: No external libraries required

## 📊 Data Management

### Local Storage
- **Login Status**: Persistent login across browser sessions
- **Booking Data**: All tickets stored locally
- **Data Persistence**: Survives browser restarts

### Data Export
- **CSV Format**: Standard spreadsheet format
- **Complete Data**: All booking details included
- **Timestamped Files**: Unique filenames with dates

## 🚨 Validation Rules

### Input Validation
- **Movie Name**: Only alphabets and spaces allowed
- **Language**: Only alphabets and spaces allowed
- **Seats**: Must be between 1 and 10
- **Required Fields**: All fields must be filled

### Business Logic
- **Standard Ticket**: ₹100 per seat
- **Premium Ticket**: ₹200 per seat
- **Total Cost**: Automatically calculated
- **Unique IDs**: Each booking gets a unique identifier

## 🔒 Security Features

### Authentication
- **Credential Validation**: Server-side equivalent validation
- **Session Management**: Persistent login state
- **Access Control**: Dashboard only accessible after login

### Data Protection
- **Input Sanitization**: Prevents malicious input
- **Local Storage**: Data stays on user's device
- **No External APIs**: Self-contained application

## 🎯 Future Enhancements

### Potential Improvements
- **Backend Integration**: Connect to Java backend via REST API
- **Database Storage**: Persistent server-side storage
- **User Management**: Multiple admin accounts
- **Payment Integration**: Online payment processing
- **Email Notifications**: Booking confirmations via email
- **Seat Selection**: Visual seat map for theaters
- **Movie Database**: Integration with movie APIs

## 🐛 Troubleshooting

### Common Issues
1. **Login Not Working**: Ensure correct credentials (Bhargavi/123456)
2. **Bookings Not Saving**: Check browser's local storage permissions
3. **Export Not Working**: Ensure browser allows downloads
4. **Styling Issues**: Clear browser cache and reload

### Browser Support
- **Modern Browsers**: Full functionality
- **Older Browsers**: Limited CSS support, basic functionality
- **Mobile Browsers**: Full responsive support

## 📝 License

This frontend is part of the Movie Ticket Booking System project. Feel free to modify and extend according to your needs.

## 🤝 Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or issues:
- Check the troubleshooting section
- Review the code comments
- Ensure all files are in the same directory
- Verify browser compatibility

---

**Enjoy your movie ticket booking experience! 🎬🍿** 