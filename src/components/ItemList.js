import React from 'react';
import './ItemList.css';

const ItemList = ({ items, onDeleteItem }) => {
  if (items.length === 0) {
    return (
      <div className="item-list-container">
        <h2>Your Items</h2>
        <div className="empty-state">
          <p>No items added yet. Use the form above to add your first item!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="item-list-container">
      <h2>Your Items ({items.length})</h2>
      <div className="items-grid">
        {items.map(item => (
          <div key={item.id} className="item-card">
            <div className="item-header">
              <h3 className="item-name">{item.name}</h3>
              <button 
                className="delete-btn"
                onClick={() => onDeleteItem(item.id)}
                aria-label="Delete item"
              >
                ×
              </button>
            </div>
            <p className="item-description">{item.description}</p>
            <div className="item-quantity">
              <span className="quantity-label">Quantity:</span>
              <span className="quantity-value">{item.quantity}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemList;
