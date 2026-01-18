# FOCUS - Text-to-Speech Reader

A modern, web-based text-to-speech reader that helps you listen to text files with customizable voice controls and hands-free navigation.

## ✨ Features

- 📄 **File Upload**: Load any `.txt` file for reading
- 🎙️ **Multiple Voice Options**: Choose from available system voices
- 🎚️ **Customizable Controls**: Adjust speed, pitch, and volume
- 🗣️ **Voice Commands**: Say "next" to automatically advance to the next paragraph
- ✅ **Manual Navigation**: Click "Continue" button to move forward
- 🎯 **Visual Tracking**: Active paragraph highlighting with smooth scrolling
- 🌓 **Dark Mode**: Toggle between light and dark themes
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Edge, Safari, or Firefox)
- Text files you want to read

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/tts-generator.git
```

2. Navigate to the project directory:
```bash
cd tts-generator
```

3. Open `index.html` in your web browser, or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

4. Visit `http://localhost:8000` in your browser

## 🎯 How to Use

1. **Upload a Text File**: Click on the file input to select a `.txt` file
2. **Select Voice**: Choose your preferred voice from the dropdown menu
3. **Adjust Settings**: Fine-tune speed, pitch, and volume using the sliders
4. **Listen**: The app will automatically start reading the first paragraph
5. **Navigate**:
   - Say "next" to move to the next paragraph (voice recognition)
   - Click the "Continue" button for manual control
6. **Toggle Theme**: Switch between light and dark modes using the header button

## 🛠️ Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling with CSS variables and responsive design
- **JavaScript**: Core functionality and Web APIs
- **Web Speech API**: Text-to-speech synthesis and voice recognition

## 🔧 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Safari
- ⚠️ Firefox (Limited voice recognition support)

## 📝 Features in Detail

### Voice Recognition
The app listens for the word "next" to automatically advance to the next paragraph, enabling hands-free reading.

### Customizable Voice Controls
- **Speed**: 0.1x to 2.0x playback speed
- **Pitch**: 0 to 2 pitch adjustment
- **Volume**: 0 to 1 volume control

### Paragraph-by-Paragraph Reading
Text is split into paragraphs and read sequentially with visual highlighting for easy tracking.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Created with ❤️ by Sidhant Bahri

## 🙏 Acknowledgments

- Built using the Web Speech API
- Inspired by the need for accessible text reading tools

---

**Note**: Voice recognition works best in Chrome/Edge browsers. Ensure microphone permissions are enabled for voice commands to work.
