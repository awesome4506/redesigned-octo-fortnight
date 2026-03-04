# 🎯 IBM Trivia Challenge

A fun, interactive trivia game about IBM's history, innovations, and technology. Perfect for events, team building, or testing your IBM knowledge!

![IBM Trivia Game](https://img.shields.io/badge/IBM-Trivia%20Game-0f62fe?style=for-the-badge&logo=ibm)

## 🌟 Features

- **15 IBM-themed questions** covering history, products, innovations, and culture
- **Timed challenges** - 20 seconds per question to keep it exciting
- **Smart scoring system** - Base points + time bonus for quick answers
- **Local leaderboard** - Track top 10 scores using browser storage
- **Responsive design** - Works perfectly on desktop, tablet, and mobile
- **Share functionality** - Share your score with friends
- **IBM-branded UI** - Professional design with IBM's signature blue

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended)

1. **Fork or clone this repository**
   ```bash
   git clone https://github.com/yourusername/ibm-trivia-game.git
   ```

2. **Push to your GitHub repository**
   ```bash
   cd ibm-trivia-game
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository settings
   - Navigate to "Pages" section
   - Select "main" branch as source
   - Click "Save"

4. **Access your game**
   - Your game will be live at: `https://yourusername.github.io/ibm-trivia-game`
   - Share this URL at your event!

### Option 2: Local Development

Simply open `index.html` in your web browser:

```bash
cd ibm-trivia-game
open index.html  # macOS
# or
start index.html  # Windows
# or
xdg-open index.html  # Linux
```

## 📁 Project Structure

```
ibm-trivia-game/
├── index.html          # Main HTML structure
├── style.css           # IBM-themed styling
├── script.js           # Game logic and questions
└── README.md           # This file
```

## 🎮 How to Play

1. **Enter your name** on the welcome screen
2. **Click "Start Quiz"** to begin
3. **Answer 15 questions** about IBM
4. **Race against time** - You have 20 seconds per question
5. **Earn bonus points** for quick correct answers
6. **View your results** and see how you rank on the leaderboard
7. **Share your score** with friends and colleagues

## 🏆 Scoring System

- **Base Points**: 100 points per correct answer
- **Time Bonus**: Up to 50 bonus points based on speed
- **Maximum Score**: 1,500 points (perfect score with all time bonuses)

### Performance Ratings

- **100%** - IBM Expert! 🎉
- **80-99%** - Excellent IBM Knowledge! 🌟
- **60-79%** - Good Job! 👍
- **40-59%** - Keep Learning! 📚
- **0-39%** - Room to Grow! 💪

## 🎨 Customization

### Adding Your Own Questions

Edit the `triviaQuestions` array in `script.js`:

```javascript
const triviaQuestions = [
    {
        question: "Your question here?",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correct: 0, // Index of correct answer (0-3)
        explanation: "Explanation of the correct answer"
    },
    // Add more questions...
];
```

### Changing Colors

Modify CSS variables in `style.css`:

```css
:root {
    --ibm-blue: #0f62fe;
    --ibm-blue-dark: #0043ce;
    --ibm-blue-light: #4589ff;
    /* Customize other colors... */
}
```

### Adjusting Timer

Change the `QUESTION_TIME` constant in `script.js`:

```javascript
const QUESTION_TIME = 20; // Change to desired seconds
```

## 📱 Mobile Optimization

The game is fully responsive and optimized for:
- 📱 Mobile phones (portrait and landscape)
- 📱 Tablets
- 💻 Desktop computers
- 🖥️ Large displays

## 🌐 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## 💾 Data Storage

- **Leaderboard**: Stored locally in browser's localStorage
- **No backend required**: Everything runs client-side
- **Privacy-friendly**: No data sent to external servers
- **Persistent scores**: Leaderboard survives page refreshes

## 🎯 Use Cases

Perfect for:
- 🎉 **Corporate events** - IBM-themed gatherings
- 👥 **Team building** - Fun competition among colleagues
- 📚 **Training sessions** - Test knowledge retention
- 🎊 **Conferences** - Engage attendees during breaks
- 🏢 **Onboarding** - Help new employees learn about IBM

## 🔧 Technical Details

- **Pure vanilla JavaScript** - No frameworks or dependencies
- **Lightweight** - Total size < 100KB
- **Fast loading** - Optimized for quick access
- **Offline-capable** - Works after initial load
- **SEO-friendly** - Proper meta tags included

## 📊 Analytics (Optional)

To track game usage, you can add Google Analytics or similar:

```html
<!-- Add to index.html before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-ID');
</script>
```

## 🤝 Contributing

Want to improve the game? Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🙋 Support

Having issues? Here are some common solutions:

**Q: Leaderboard not saving?**
- Check if browser allows localStorage
- Try a different browser
- Clear cache and reload

**Q: Timer not working?**
- Ensure JavaScript is enabled
- Check browser console for errors

**Q: Game not loading?**
- Verify all files are in the same directory
- Check file paths in index.html

## 🎉 Credits

Created for IBM-themed events and trivia enthusiasts.

Questions based on publicly available IBM history and information.

---

**Ready to test your IBM knowledge?** 🚀

[Play Now](https://yourusername.github.io/ibm-trivia-game) | [Report Issue](https://github.com/yourusername/ibm-trivia-game/issues)

Made with ❤️ for IBM enthusiasts