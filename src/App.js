import React, { useState } from 'react';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import './App.css';

function App() {
  const [items, setItems] = useState([]);

  const handleAddItem = (newItem) => {
    setItems(prevItems => [...prevItems, newItem]);
  };

  const handleDeleteItem = (itemId) => {
    setItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>Item List Manager</h1>
          <p>Organize and track your items with ease</p>
        </header>
        
        <main>
          <ItemForm onAddItem={handleAddItem} />
          <ItemList items={items} onDeleteItem={handleDeleteItem} />
        </main>
      </div>
    </div>
  );
}

export default App;
