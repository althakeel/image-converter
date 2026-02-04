# PDF to PNG Converter

A React-based web application that converts PDF documents into PNG images. Each page of the PDF is converted to a separate PNG file.

## Features

- 📄 Upload PDF files with drag-and-drop support
- 🖼️ Convert each PDF page to high-quality PNG images
- ⚡ Fast conversion with real-time progress tracking
- 💾 Download individual images or all at once
- 📱 Responsive design for desktop and mobile
- 🎨 Modern, intuitive user interface

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Navigate to the project directory:
```bash
cd pdf-to-png-converter
```

2. Install dependencies (already done, but if needed):
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

## Usage

1. **Select a PDF**: Click on the upload area to choose a PDF file from your computer
2. **Convert**: Click the "Convert to PNG" button to start the conversion
3. **Monitor Progress**: Watch the progress bar as your PDF is being converted
4. **Download**: Download individual PNG images or all at once

## Technologies Used

- **React**: UI framework
- **PDF.js**: PDF rendering and processing
- **Canvas API**: Image conversion
- **CSS3**: Styling and animations

## Project Structure

```
src/
├── components/
│   └── PDFConverter.js      # Main converter component
├── styles/
│   └── PDFConverter.css     # Component styling
├── App.js                   # Main app component
├── App.css                  # App styling
└── index.js                 # Entry point
```

## Dependencies

- `react`: ^18.2.0
- `react-dom`: ^18.2.0
- `react-scripts`: ^5.0.0
- `pdfjs-dist`: ^4.0.0

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Known Limitations

- Large PDFs (100+ pages) may take longer to convert
- Image quality depends on the PDF resolution
- Some encrypted PDFs may not be convertible

## Future Enhancements

- Batch processing of multiple PDFs
- Custom image quality settings
- Different output formats (JPEG, WebP)
- Crop and edit individual pages
- Cloud storage integration

## License

MIT License - feel free to use this project for personal or commercial purposes.

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
