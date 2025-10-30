import React, { useState } from "react";
import "./BikePage.css";

// Import images
import bike1 from "../assets/bike1.jpg";
import bike2 from "../assets/bike1.jpg";
import bike3 from "../assets/bike2.jpg";
import bike4 from "../assets/bike2.jpg";
import bike5 from "../assets/bike3.jpg";
import bike6 from "../assets/bike3.jpg";

function BikePage() {
  const bikeData = [
    { id: 1, name: "Royal Enfield Classic 350", brand: "Royal Enfield", cost: 2500, age: "1 year", mileage: "5000 km", image: bike1 },
    { id: 2, name: "Suzuki Gixxer", brand: "Suzuki", cost: 1500, age: "2 years", mileage: "8000 km", image: bike2 },
    { id: 3, name: "KTM Duke 390", brand: "Duke", cost: 3000, age: "1 year", mileage: "3000 km", image: bike3 },
    { id: 4, name: "Yamaha Fez", brand: "Fez", cost: 1200, age: "3 years", mileage: "10000 km", image: bike4 },
    { id: 5, name: "Honda CB Shine", brand: "Honda", cost: 1800, age: "2 years", mileage: "7000 km", image: bike5 },
    { id: 6, name: "Bajaj Pulsar 150", brand: "Bajaj", cost: 1000, age: "4 years", mileage: "12000 km", image: bike6 }
  ];

  const [filters, setFilters] = useState({ minCost: 0, maxCost: 5000, brand: "All" });
  const [selectedBike, setSelectedBike] = useState(null);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const filteredBikes = bikeData.filter(bike => 
    bike.cost >= parseInt(filters.minCost) &&
    bike.cost <= parseInt(filters.maxCost) &&
    (filters.brand === "All" || bike.brand === filters.brand)
  );

  const brands = ["All", ...new Set(bikeData.map(b => b.brand))];

  return (
    <div className="bike-page">
      <div className="filters-section">
        <h2>Filter Bikes</h2>
        <div className="filter-group">
          <label>Cost Range: ${filters.minCost} - ${filters.maxCost}</label>
          <input type="range" name="minCost" min="0" max="5000" step="100" value={filters.minCost} onChange={handleFilterChange}/>
          <input type="range" name="maxCost" min="0" max="5000" step="100" value={filters.maxCost} onChange={handleFilterChange}/>
        </div>
        <div className="filter-group">
          <label>Brand</label>
          <select name="brand" value={filters.brand} onChange={handleFilterChange}>
            {brands.map(brand => <option key={brand} value={brand}>{brand}</option>)}
          </select>
        </div>
      </div>

      <div className="bikes-grid">
        {filteredBikes.map(bike => (
          <div key={bike.id} className="bike-card">
            <img src={bike.image} alt={bike.name}/>
            <h3>{bike.name}</h3>
            <p>{bike.brand} • ${bike.cost}</p>
            <button onClick={() => setSelectedBike(bike)}>View Details</button>
          </div>
        ))}
      </div>

      {selectedBike && (
        <div className="modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedBike(null)}>×</button>
            <img src={selectedBike.image} alt={selectedBike.name}/>
            <h2>{selectedBike.name}</h2>
            <p><strong>Brand:</strong> {selectedBike.brand}</p>
            <p><strong>Cost:</strong> ${selectedBike.cost}</p>
            <p><strong>Age:</strong> {selectedBike.age}</p>
            <p><strong>Mileage:</strong> {selectedBike.mileage}</p>
            <div className="action-buttons">
              <button className="enquiry-btn">Enquiry Now</button>
              <button className="call-btn"><a href="tel:+1234567890">Call Now</a></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BikePage;
