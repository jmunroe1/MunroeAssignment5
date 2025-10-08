# Week 6 Assignment - 3D SceneView with Interactive Features

**Student:** Jonathan Munroe  
**Course:** GIST 5300 - Intro to Web GIS  
**Date:** October 8, 2025  

## 📖 Assignment Overview

This assignment demonstrates the implementation of a 3D web mapping application using ArcGIS API for JavaScript 4.33. The application showcases important locations in my life with interactive features including click-to-zoom functionality, clustering, and city search capabilities.

## 🌐 Live Demo

**View the interactive map:** [https://jmunroe1.github.io/MunroeAssignment5/week6Assignment/week6Assignment/](https://jmunroe1.github.io/MunroeAssignment5/week6Assignment/week6Assignment/)

*Note: If the link above doesn't work immediately, GitHub Pages may take a few minutes to deploy. You can also access it through the repository's Settings > Pages section.*

## 🗺️ Featured Locations

The map displays four significant locations from my life:

1. **🎓 Undergraduate School** - Delaware, Ohio (Blue marker)
2. **📚 Graduate School** - Laramie, Wyoming (Red marker)
3. **🏠 Hometown** - Kirkwood, Missouri (Green marker)
4. **🏔️ Seasonal Work** - Polebridge, Montana (Orange marker)

## ✨ Key Features

### ✅ Assignment Requirements Met:

- **Custom myStuff Object**: Personal locations with proper JSON formatting including coordinates
- **Modified Symbology**: Unique colors and sizes for each location type
- **Custom Popup Formatting**: Enhanced popup templates with location details
- **SceneView Behavior**: 3D terrain with custom camera positioning and hybrid basemap
- **Click-to-Zoom Functionality**: Click any marker to zoom to that location
- **Clustering System**: Visual clustering when multiple points are close together
- **City Search Feature**: Search and navigate to 60+ major US cities

### 🎯 Interactive Elements:

- **Click Navigation**: Click any location marker to zoom in
- **City Search Bar**: Type city names to search and navigate
- **3D Terrain**: Elevated terrain visualization with hybrid satellite imagery
- **Popup Information**: Detailed information for each location
- **Clustering**: Automatic grouping of nearby points with count display

## 🛠️ Technical Implementation

### Technologies Used:
- **ArcGIS API for JavaScript 4.33**
- **HTML5 & CSS3**
- **ES6 JavaScript Modules**
- **3D SceneView with Elevation Services**

### Key Components:
- `map.js` - Main application logic and map initialization
- `obj.js` - Location data and city database
- `index.html` - User interface and search functionality
- `jquery-1.11.1.min.js` - jQuery library for enhanced interactions

### Code Architecture:
- Modular ES6 imports for ArcGIS components
- Unique value renderer for custom symbology
- Feature clustering with custom styling
- Event-driven click handlers for interactivity
- Dynamic search functionality with real-time results

## 📱 User Interface

- **Search Container**: Top-left positioned search interface
- **Responsive Design**: Adapts to different screen sizes
- **Clean Styling**: Modern, minimalist design approach
- **Intuitive Navigation**: Click-to-zoom and search-to-navigate

## 🎨 Symbology Details

Each location type has distinct visual styling:
- **Undergraduate School**: Blue circle (20px)
- **Graduate School**: Red circle (22px) 
- **Hometown**: Green circle (18px)
- **Seasonal Work**: Orange circle (19px)
- **Clusters**: Gray circles with white outline showing count

## 📊 Data Sources

- **Personal Locations**: Custom coordinate data for biographical locations
- **City Database**: 60+ major US cities with population over 300,000
- **Basemap**: ArcGIS Hybrid satellite imagery
- **Elevation**: ArcGIS World Elevation 3D terrain service

## 🔧 Setup Instructions

1. Clone this repository
2. Open `week6Assignment/week6Assignment/index.html` in a web browser
3. Ensure internet connection for ArcGIS API and elevation services
4. No additional setup required - runs directly in browser

## 📝 Assignment Compliance

This project fulfills all Week 6 assignment requirements:
- ✅ Modified myStuff object with personal details
- ✅ Custom point symbology 
- ✅ Enhanced popup formatting
- ✅ Modified SceneView behavior
- ✅ Click-to-zoom functionality using ArcGIS API reference
- ✅ Clustering visualization for point management
- ✅ Search functionality with predefined city coordinates

## 📞 Contact

**Jonathan Munroe**  
**Email:** [Your Email]  
**Course:** GIST 5300 - Intro to Web GIS  

---

*This assignment demonstrates proficiency in 3D web mapping, JavaScript ES6 modules, ArcGIS API implementation, and interactive web application development.*
