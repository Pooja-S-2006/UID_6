import React, { useState } from 'react';
import './ItemForm.css';

const ItemForm = ({ onAddItem }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name.trim() || !formData.description.trim() || !formData.quantity) {
      alert('Please fill in all fields');
      return;
    }

    if (formData.quantity <= 0) {
      alert('Quantity must be greater than 0');
      return;
    }

    // Create new item
    const newItem = {
      id: Date.now(),
      name: formData.name.trim(),
      description: formData.description.trim(),
      quantity: parseInt(formData.quantity)
    };

    onAddItem(newItem);

    // Reset form
    setFormData({
      name: '',
      description: '',
      quantity: ''
    });
  };

  return (
    <div className="item-form-container">
      <h2>Add New Item</h2>
      <form onSubmit={handleSubmit} className="item-form">
        <div className="form-group">
          <label htmlFor="name">Item Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter item name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter item description"
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity:</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="Enter quantity"
            min="1"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Item
        </button>
      </form>
    </div>
  );
};

export default ItemForm;
