# ❓ FAQ Accordion

A premium FAQ section with smooth accordion animations, numbered questions, live search with highlighted matches and a "no results" state.

![FAQ Accordion screenshot](screenshot.png)

## ✨ Features
- Smooth height animation using CSS grid rows (`0fr` → `1fr`)
- Only one answer is open at a time
- Rotating arrow and numbered badges
- Live search that filters and highlights matches
- Empty-state message when nothing matches
- Keyboard-friendly buttons with `aria-expanded`

## 🛠 Tech Stack
- HTML5, CSS3 (grid-template-rows animation, keyframes)
- Vanilla JavaScript (event delegation, filtering)

## 🚀 How to Run
Open `index.html` in your browser.

## ✏️ Customise
Edit the `faqs` array in the script:
```js
{ q: "Your question?", a: "Your answer." }
```

## 📂 Structure
```
19-faq-accordion/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Animating height without knowing the exact height
- Accordion behaviour with event delegation
- Highlighting search matches safely (escaping HTML first)
