# React Gradient App

A beautiful React.js application featuring stunning gradient-styled header and footer components.

## Features

- 🎨 **Beautiful Gradient Header**: A responsive navigation header with smooth gradient background and hover effects
- 🌅 **Gradient Footer**: A comprehensive footer with multiple sections and gradient styling
- 📱 **Responsive Design**: Works perfectly on all screen sizes
- ⚡ **Modern React**: Built with React 18 and modern development practices
- 🎯 **Clean Code**: Well-organized component structure with separate CSS files

## Project Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.css
│   └── Footer/
│       ├── Footer.jsx
│       └── Footer.css
├── App.jsx
├── App.css
└── index.js
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd conference
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Available Scripts

- `npm start` - Runs the development server
- `npm run build` - Creates a production build
- `npm run dev` - Alternative development server command

## Component Features

### Header Component
- **Gradient Background**: Beautiful blue-purple gradient
- **Responsive Navigation**: Collapsible menu for mobile devices
- **Hover Effects**: Smooth animations on navigation items
- **Call-to-Action Button**: Prominent gradient button

### Footer Component
- **Multi-Section Layout**: Company info, quick links, services, and contact
- **Social Media Links**: Gradient-styled social buttons
- **Responsive Grid**: Adapts to different screen sizes
- **Copyright Section**: Clean bottom section with legal links

### Main Content
- **Hero Section**: Eye-catching introduction with gradient background
- **Features Section**: Showcase of app capabilities with cards
- **Call-to-Action**: Conversion-focused section

## Customization

### Changing Gradients

You can easily customize the gradient colors by modifying the CSS files:

**Header gradients** (`src/components/Header/Header.css`):
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Footer gradients** (`src/components/Footer/Footer.css`):
```css
background: linear-gradient(135deg, #2c3e50 0%, #3498db 50%, #9b59b6 100%);
```

### Adding New Sections

To add new sections to the main content, edit `src/App.jsx` and create corresponding styles in `src/App.css`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **React 18**: Modern React with hooks
- **Webpack 5**: Module bundler and dev server
- **Babel**: JavaScript transpiler
- **CSS3**: Advanced styling with gradients and animations

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Support

If you have any questions or need help, please open an issue in the repository.

---

Built with ❤️ using React and beautiful gradients!