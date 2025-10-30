import React, { useState } from 'react';

function SellForm() {
  const [formData, setFormData] = useState({
    brand: '',
    name: '',
    year: '',
    price: '',
    km: '',
    location: '',
    photos: null
  });
  
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files : value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Listing submitted! (demo)');
    // Reset form
    setFormData({
      brand: '',
      name: '',
      year: '',
      price: '',
      km: '',
      location: '',
      photos: null
    });
  };
  
  return (
    <section id="sell" style={{marginTop: '20px'}}>
      <h2>Sell Your Bike</h2>
      <div className="card" style={{padding: '16px'}}>
        <form className="sell" onSubmit={handleSubmit}>
          <label>
            Brand
            <select 
              name="brand" 
              value={formData.brand} 
              onChange={handleChange} 
              required
            >
              <option value="">Select Brand</option>
              <option>Yamaha</option>
              <option>Honda</option>
              <option>Royal Enfield</option>
              <option>TVS</option>
              <option>Hero</option>
            </select>
          </label>
          
          <label>
            Model Name
            <input 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="e.g., FZ‑S v3" 
              required 
            />
          </label>
          
          <label>
            Year
            <input 
              name="year" 
              type="number" 
              value={formData.year} 
              onChange={handleChange} 
              placeholder="e.g., 2020" 
              required 
            />
          </label>
          
          <label>
            Price (₹)
            <input 
              name="price" 
              type="number" 
              value={formData.price} 
              onChange={handleChange} 
              placeholder="e.g., 78000" 
              required 
            />
          </label>
          
          <label>
            KM Driven
            <input 
              name="km" 
              type="number" 
              value={formData.km} 
              onChange={handleChange} 
              placeholder="e.g., 18000" 
              required 
            />
          </label>
          
          <label>
            Location
            <input 
              name="location" 
              value={formData.location} 
              onChange={handleChange} 
              placeholder="City" 
              required 
            />
          </label>
          
          <label>
            Photos
            <input 
              name="photos" 
              type="file" 
              onChange={handleChange} 
              accept="image/*" 
              multiple 
            />
          </label>
          
          <button className="btn primary" type="submit">Submit Listing</button>
        </form>
      </div>
    </section>
  );
}

export default SellForm;