// sellbikeform.jsx
import React, { useState, useRef } from "react";
import "./SellBikeForm.css";

function SellBikeForm({ onAddBike }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "Motorcycle",
    price: "",
    originalPrice: "",
    brand: "",
    kilometers: "",
    mileage: "",
    condition: "",
    owners: "",
    fuelType: "",
    registrationYear: "",
    location: "",
    description: "",
    contact: "",
    image: "",
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check if file is an image
    if (!file.type.match('image.*')) {
      alert("Please select an image file");
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Please select an image smaller than 5MB");
      return;
    }

    setIsUploading(true);
    
    // Create a preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
      setIsUploading(false);
    };
    reader.readAsDataURL(file);

    // For a real application, you would upload to a server here
    // For this example, we'll store as base64 (not recommended for production)
    const uploadReader = new FileReader();
    uploadReader.onload = (e) => {
      setFormData({ ...formData, image: e.target.result });
    };
    uploadReader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    setFormData({ ...formData, image: "" });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBike = {
      id: Date.now(),
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice),
      image: formData.image || "https://via.placeholder.com/400",
      specs: {
        brand: formData.brand,
        gears: "4 Speed",
        condition: formData.condition,
        kilometers: formData.kilometers,
        mileage: formData.mileage,
        owners: formData.owners,
        fuelType: formData.fuelType,
        registrationYear: formData.registrationYear,
        location: formData.location,
      },
      description: formData.description,
      contact: formData.contact,
    };

    // Save to localStorage
    const existingBikes = JSON.parse(localStorage.getItem("bikesList") || "[]");
    const updatedBikes = [...existingBikes, newBike];
    localStorage.setItem("bikesList", JSON.stringify(updatedBikes));
    
    onAddBike(newBike);
    alert("✅ Your bike has been listed!");
    
    // Reset form
    setFormData({
      name: "",
      category: "Motorcycle",
      price: "",
      originalPrice: "",
      brand: "",
      kilometers: "",
      mileage: "",
      condition: "",
      owners: "",
      fuelType: "",
      registrationYear: "",
      location: "",
      description: "",
      contact: "",
      image: "",
    });
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="sell-form-container">
      <h2>Sell Your Bike</h2>
      <form onSubmit={handleSubmit} className="sell-form">
        <div className="form-column">
          <input type="text" name="name" placeholder="Bike Name" value={formData.name} onChange={handleChange} required />
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="Motorcycle">Motorcycle</option>
            <option value="Scooter">Scooter</option>
          </select>
          <div className="price-group">
            <input type="number" name="price" placeholder="Selling Price (INR)" value={formData.price} onChange={handleChange} required />
            <input type="number" name="originalPrice" placeholder="Original Price (INR)" value={formData.originalPrice} onChange={handleChange} required />
          </div>
          <input type="text" name="brand" placeholder="Brand" value={formData.brand} onChange={handleChange} />
          <input type="text" name="kilometers" placeholder="Kilometers Driven" value={formData.kilometers} onChange={handleChange} />
          <input type="text" name="mileage" placeholder="Mileage (kmpl)" value={formData.mileage} onChange={handleChange} />
          <input type="text" name="condition" placeholder="Condition (Good/Excellent)" value={formData.condition} onChange={handleChange} />
        </div>

        <div className="form-column">
          <input type="number" name="owners" placeholder="Number of Owners" value={formData.owners} onChange={handleChange} />
          <input type="text" name="fuelType" placeholder="Fuel Type (Petrol/Diesel/Electric)" value={formData.fuelType} onChange={handleChange} />
          <input type="number" name="registrationYear" placeholder="Registration Year" value={formData.registrationYear} onChange={handleChange} />
          <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
          <input type="text" name="contact" placeholder="Contact Number" value={formData.contact} onChange={handleChange} required />
          
          <div className="image-upload-section">
            <label htmlFor="image-upload" className="image-upload-label">
              {isUploading ? "Uploading..." : "Upload Bike Image"}
            </label>
            <input 
              id="image-upload"
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload}
              ref={fileInputRef}
              className="image-upload-input"
            />
            
            {imagePreview && (
              <div className="image-preview-container">
                <img src={imagePreview} alt="Preview" className="image-preview" />
                <button type="button" onClick={removeImage} className="remove-image-btn">
                  ×
                </button>
              </div>
            )}
            
            <div className="image-url-fallback">
              <span>Or enter image URL:</span>
              <input 
                type="text" 
                name="image" 
                placeholder="Image URL" 
                value={formData.image} 
                onChange={handleChange} 
              />
            </div>
          </div>
        </div>

        <textarea name="description" placeholder="Describe your bike (features, history, reason for selling, etc.)" value={formData.description} onChange={handleChange}></textarea>
        
        <button type="submit" className="btn-submit" disabled={isUploading}>
          {isUploading ? "Publishing..." : "Publish Listing"}
        </button>
      </form>
    </div>
  );
}

export default SellBikeForm;