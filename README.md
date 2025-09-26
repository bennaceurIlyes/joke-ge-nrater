## Joke Generator (Vanilla JS)

A simple, stylish web app that fetches a random joke from the Official Joke API and displays it in a centered card. Built with plain HTML, CSS, and JavaScript.

### Features
- **Random joke fetch**: Uses `https://official-joke-api.appspot.com/random_joke`.
- **Clean UI**: Gradient background, animated card, and modern buttons.
- **Clear action**: Quickly reset the joke card with a single click.

### Project Structure
```
.
├── index.html   # App markup and script/style includes
├── style.css    # Styles for layout, card, and buttons
└── script.js    # Logic to fetch and render jokes
```

### Getting Started
1. **Clone or download** this folder to your machine.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).

No build steps or dependencies are required.

### Usage
- Click the `joke` button to fetch a new joke.
- Click the `clear` button to clear the current joke.

### Implementation Notes
- The main function is `getjoke()` in `script.js`, which fetches a random joke and renders the `setup` and `punchline` inside the `#card` element.
- Errors are caught and logged to the console.

### API
- Official Joke API: `https://official-joke-api.appspot.com/random_joke`

### Possible Improvements
- Add loading state and error message in the UI.
- Disable the `joke` button while a fetch is in progress.
- Add keyboard accessibility and ARIA roles for better UX.

### License
This project is open-source. Use it freely.


