# Item List Manager

A React application that allows users to add and manage items with a form interface.

## Features

- **Add Items**: Form with fields for name, description, and quantity
- **View Items**: Display all added items in a responsive grid layout
- **Delete Items**: Remove items from the list
- **Form Validation**: Ensures all fields are filled and quantity is positive
- **Modern UI**: Clean, responsive design with hover effects

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

1. Fill out the form with:
   - **Item Name**: The name of your item
   - **Description**: A detailed description
   - **Quantity**: A positive number

2. Click "Add Item" to add it to your list

3. View your items in the grid below the form

4. Click the "×" button on any item card to delete it

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── ItemForm.js       # Form component for adding items
│   ├── ItemForm.css      # Styles for the form
│   ├── ItemList.js       # Component to display items
│   └── ItemList.css      # Styles for the item list
├── App.js                # Main application component
├── App.css               # Main application styles
├── index.js              # Application entry point
└── index.css             # Global styles
```
