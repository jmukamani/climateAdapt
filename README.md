# ClimateAdapt Kenya - Climate Learning Platform

A comprehensive mobile-first climate adaptation learning platform designed specifically for Kenyan farmers, pastoralists, and rural communities. The platform blends indigenous knowledge with modern climate science to deliver personalized education through an accessible interface.

## 🌍 Mission

Empower 50,000 Kenyan farmers across all 47 counties with climate adaptation knowledge, bridging the gap between scientific climate projections and actionable, culturally-relevant farming practices.

## ✨ Key Features

### 🎯 Core Functionality
- **User Registration & Profiling** - Capture farming type, location, experience, and preferences
- **Personalized Dashboard** - Weather updates, learning progress, and recommendations
- **Interactive Learning Modules** - Video, audio, and text content in multiple languages
- **Community Forum** - Peer-to-peer knowledge sharing and support
- **Indigenous Knowledge Library** - Traditional practices from Kenyan communities
- **Offline Functionality** - Learn without internet connection
- **Progress Tracking** - Monitor learning achievements and certificates

### 📱 Mobile-First Design
- Responsive design optimized for smartphones
- Progressive Web App (PWA) capabilities
- Works on Android 6.0+ devices
- Minimal data usage for rural connectivity
- Offline content viewing and sync

### 🌾 Learning Content
- **Drought Management & Water Conservation**
- **Soil Health & Conservation Agriculture**
- **Climate-Smart Crop Selection**
- **Livestock Management in Changing Climate**
- **Agroforestry & Tree Planting**
- **Post-Harvest Handling & Storage**
- **Indigenous Knowledge Integration**
- **Market Access & Climate Finance**

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (for development)

### Installation

1. **Clone or download the project files**
   ```bash
   # If using git
   git clone [repository-url]
   cd climate-adapt-kenya
   ```

2. **Start a local web server**
   
   **Option A: Using Python (if installed)**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   **Option B: Using Node.js (if installed)**
   ```bash
   npx serve .
   ```
   
   **Option C: Using PHP (if installed)**
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**
   - Navigate to `http://localhost:8000`
   - Or open `index.html` directly in your browser

### 📱 Installing as PWA

1. Open the app in Chrome/Edge on mobile
2. Tap the menu (three dots)
3. Select "Add to Home Screen" or "Install App"
4. The app will install like a native app

## 🏗️ Project Structure

```
climate-adapt-kenya/
├── index.html          # Main application HTML
├── styles.css          # All CSS styles and responsive design
├── app.js             # Main JavaScript application logic
├── data.js            # Hardcoded data for MVP (modules, posts, etc.)
├── manifest.json      # PWA manifest file
├── sw.js              # Service Worker for offline functionality
├── offline.html       # Offline fallback page
└── README.md          # This file
```

## 🎨 Design Features

### Kenyan Cultural Elements
- Kenyan flag colors (red, green, black) as accent colors
- Local imagery and culturally appropriate icons
- Support for multiple Kenyan languages
- Indigenous knowledge integration

### Accessibility
- High contrast for outdoor screen visibility
- Large, touch-friendly buttons
- Simple navigation for first-time app users
- Voice-friendly interface elements

## 📊 Sample Data Included

The MVP includes hardcoded data for demonstration:

### Learning Modules (10 modules)
- Water Harvesting Techniques
- Soil Conservation Methods
- Drought-Resistant Crop Varieties
- Livestock Heat Stress Management
- Agroforestry for Climate Resilience
- Post-Harvest Storage Techniques
- Traditional Weather Prediction Methods
- Accessing Climate Finance
- Integrated Pest Management
- Market Access in Changing Climate

### Community Content
- Sample forum posts from different counties
- Success stories from Kenyan farmers
- Indigenous knowledge from various communities
- Weather data for major Kenyan counties

## 🔧 Customization

### Adding New Modules
1. Edit `data.js` file
2. Add new module object to `getModulesData()` function
3. Include quiz questions and learning objectives
4. Update category filters in HTML if needed

### Modifying User Registration
1. Edit registration form in `index.html`
2. Update form handling in `app.js`
3. Add validation and data processing as needed

### Styling Changes
1. Edit `styles.css` for visual changes
2. Modify CSS custom properties (variables) for theme colors
3. Update responsive breakpoints as needed

## 🌐 Language Support

Currently supports:
- English
- Swahili
- Kikuyu
- Kalenjin
- Maasai
- Luo

Language content is displayed based on user preferences selected during registration.

## 📱 Browser Support

- **Chrome** 60+ (recommended)
- **Firefox** 55+
- **Safari** 11+
- **Edge** 79+
- **Mobile browsers** on Android 6.0+ and iOS 11+

## 🔄 Offline Functionality

The app includes comprehensive offline support:

- **Service Worker** caches essential files
- **Progressive Web App** installs on device
- **Local storage** saves user progress
- **Background sync** updates when online
- **Offline page** guides users when disconnected

## 🚧 Future Enhancements

### Planned Features
- AR pest/disease identification via camera
- Voice-based navigation for illiterate users
- Peer mentorship matching system
- Marketplace integration for climate-smart inputs
- Financial literacy and insurance modules
- Radio program integration
- Farmer field day coordination tool

### API Integrations (Future)
- Kenya Meteorological Department weather data
- SMS gateway for notifications (Africa's Talking)
- WhatsApp Business API
- M-Pesa payment integration
- Google Translate API for multi-language support

## 📈 Success Metrics

Track these key performance indicators:
- User registrations by county
- Module completion rates
- Time spent on platform
- Quiz scores improvement over time
- Community engagement (posts, replies)
- Offline vs online usage patterns
- Language preference distribution
- Feature adoption rates

## 🤝 Contributing

This is an MVP for demonstration purposes. For production deployment:

1. **Backend Development**: Implement proper API endpoints
2. **Database Integration**: Replace localStorage with proper database
3. **Content Management**: Build admin interface for content updates
4. **User Authentication**: Implement secure user management
5. **Payment Integration**: Add M-Pesa and other payment methods
6. **SMS Integration**: Connect Africa's Talking SMS gateway
7. **Analytics**: Add Google Analytics or similar tracking
8. **Testing**: Implement comprehensive testing suite

## 📄 License

This project is created for educational and demonstration purposes. Please ensure proper licensing for production use.

## 📞 Support

For questions about this MVP implementation:
- Check the code comments for detailed explanations
- Review the browser console for any errors
- Ensure you're using a modern web browser
- Verify local server is running correctly

## 🌟 Impact Goals

- **50,000 farmers** trained within first year
- **47 counties** covered across Kenya
- **80% completion rate** for core modules
- **70% user retention** after 3 months
- **Community-driven** knowledge sharing
- **Climate resilience** improved for participating farmers

---

**ClimateAdapt Kenya** - Empowering farmers with climate knowledge through technology and tradition. 🇰🇪🌱
