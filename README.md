# Password Generator

A modern, user-friendly password generator built with React and Vite. Generate secure, customizable passwords with adjustable length and character options.

## Features

- **Adjustable Length**: Generate passwords from 8 to 40 characters
- **Number Support**: Toggle inclusion of numeric characters (0-9)
- **Special Characters**: Option to include special characters (~!@#$%^&*()<>?)
- **One-Click Copy**: Copy generated passwords to clipboard instantly
- **Real-time Generation**: Password updates automatically as you adjust settings
- **Responsive Design**: Clean, intuitive interface that works on all devices

## Demo

The password generator provides:
- Interactive range slider for password length
- Checkbox controls for numbers and special characters
- Read-only text field displaying the generated password
- Copy button for easy clipboard integration

## Tech Stack

- **React 19.2.0** - UI library with hooks (useState, useCallback, useEffect, useRef)
- **Vite** - Fast build tool and dev server (rolldown-vite 7.2.5)
- **ESLint** - Code quality and consistency

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd p2-password-gen
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Adjust Length**: Use the range slider to set password length (8-40 characters)
2. **Add Numbers**: Check the "Numbers" box to include digits
3. **Add Special Characters**: Check the "Characters" box to include special symbols
4. **Copy Password**: Click the "Copy" button to copy the password to your clipboard

The password generates automatically whenever you change any settings!

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## React Hooks Used

- `useState` - Managing password, length, and checkbox states
- `useCallback` - Optimizing password generation and copy functions
- `useEffect` - Auto-generating password on settings change
- `useRef` - Referencing input field for text selection

## License

This project is open source and available for personal and educational use.

## Future Enhancements

- Password strength indicator
- Save password history
- Custom character sets
- Dark/light theme toggle
- Export passwords securely
