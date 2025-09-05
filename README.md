# Word Master - Vocabulary Learning App

A mobile-friendly web application for learning English vocabulary through word selection and interactive quizzes.

## Features

- **Word Selection Interface**: Browse and select 100 words you don't know
- **Interactive Quiz**: Test your knowledge with multiple choice questions
- **Mobile Optimized**: Works perfectly on Android and iOS devices
- **Progress Tracking**: Visual progress indicators and scoring system
- **Responsive Design**: Beautiful, modern UI that adapts to any screen size

## How to Use

### 1. Open the App
- Open `index.html` in any modern web browser
- The app works on desktop, tablet, and mobile devices
- For best experience on mobile, add to home screen

### 2. Select Words
- Browse through 100 common English words
- Tap on words you don't know or want to learn
- Selected words are highlighted in blue
- You can select as many or as few as you want

### 3. Take the Quiz
- Click "Start Quiz" to begin testing
- The quiz uses words you did NOT select (words you already know)
- Answer multiple choice questions about definitions or synonyms
- Get immediate feedback on correct/incorrect answers

### 4. View Results
- See your final score and percentage
- Review how many questions you got right
- Choose to retake the quiz or select new words

## Google Spreadsheet Integration

### Vocabulary Database
The app includes a comprehensive vocabulary database with 2000 words in the file `top2000_vocabulary_complete.csv`.

### Spreadsheet Columns
1. **rank** - Usage frequency ranking (1-2000)
2. **word** - The English word
3. **part_of_speech** - Grammar category (noun, verb, adjective, etc.)
4. **noun_category** - Topic grouping (for bubble charts)
5. **short_definition** - Concise meaning
6. **fun_memorable_example** - Engaging usage example
7. **spanish_es** - Spanish translation (Spain variant)

### Import to Google Sheets
1. Go to [Google Sheets](https://sheets.google.com)
2. Click "Blank" to create a new spreadsheet
3. Go to File > Import
4. Upload the `top2000_vocabulary_complete.csv` file
5. Choose "Replace spreadsheet"
6. Click "Import data"

### Using the Spreadsheet
- **Data Validation**: Set up dropdown lists for part_of_speech and noun_category columns
- **Auto-translate**: Use `=GOOGLETRANSLATE(E2,"en","es")` for additional Spanish translations
- **Bubble Charts**: Create visualizations by noun_category
- **Filtering**: Filter by part of speech or category for focused study

## Technical Details

### Files Structure
```
Words/
├── index.html          # Main app interface
├── styles.css          # Responsive styling
├── script.js           # App functionality
├── manifest.json       # PWA configuration
├── top2000_vocabulary_complete.csv  # Vocabulary database
├── create_vocabulary_list.py        # Script to generate vocabulary
└── README.md           # This file
```

### Technologies Used
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript**: Vanilla JS for app functionality
- **PWA**: Progressive Web App capabilities
- **Responsive Design**: Mobile-first approach

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding More Words
1. Edit the vocabulary data in `script.js`
2. Or modify `create_vocabulary_list.py` to generate new lists
3. Update the word count in the UI if needed

### Styling Changes
- Modify `styles.css` for visual customization
- Colors, fonts, and layout can be easily adjusted
- The app uses CSS custom properties for easy theming

### Quiz Settings
- Change quiz length in `script.js` (currently 10 questions)
- Modify question types (definition vs synonym ratio)
- Adjust scoring system

## Deployment

### Local Development
1. Clone or download the files
2. Open `index.html` in a web browser
3. No server required - works offline

### Web Hosting
1. Upload all files to any web hosting service
2. Ensure `index.html` is in the root directory
3. The app works as a static website

### PWA Installation
- On mobile: Add to home screen from browser menu
- On desktop: Install as app from browser address bar
- Works offline after first load

## Educational Benefits

### Learning Methodology
- **Active Selection**: Students choose words they need to learn
- **Spaced Repetition**: Quiz on known words reinforces learning
- **Immediate Feedback**: Instant correction helps retention
- **Progress Tracking**: Visual progress motivates continued learning

### Vocabulary Coverage
- 2000 most common English words
- Covers 90% of everyday English usage
- Organized by frequency and topic
- Includes multiple word types (nouns, verbs, adjectives, etc.)

## Support

For questions or issues:
1. Check browser console for error messages
2. Ensure JavaScript is enabled
3. Try refreshing the page
4. Test in different browsers

## License

This project is open source and available for educational use.
