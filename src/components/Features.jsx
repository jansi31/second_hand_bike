import React, { useState, useEffect } from "react";
import "./FeaturedBikes.css";

// ✅ Local Images
import royal from "../assets/royal.jpg";
import rx from "../assets/rx100.jpg";
import fez from "../assets/fez.jpg";
import honda from "../assets/honda.jpg";

// ✅ Move initialBikes outside the component to prevent recreation
const initialBikes = [
  {
    id: 1,
    name: "Royal Enfield",
    category: "Motorcycle",
    price: 15000,
    originalPrice: 20000,
    image: royal,
    contact: "9345595943", // ✅ Added contact
    specs: {
      brand: "Royal Enfield",
      gears: "5 Speed",
      condition: "Excellent",
      kilometers: "25,000 km",
      mileage: "35 km/l",
      owners: 1,
      fuelType: "Petrol",
      registrationYear: "2019",
      location: "Chennai",
    },
    description: "Perfect for off-road adventures."
  },
  {
    id: 2,
    name: "RX100",
    category: "Motorcycle",
    price: 22000,
    originalPrice: 28000,
    image: rx,
    contact: "9876543210", // ✅ Added contact
    specs: {
      brand: "Yamaha",
      gears: "4 Speed",
      condition: "Good",
      kilometers: "18,000 km",
      mileage: "40 km/l",
      owners: 2,
      fuelType: "Petrol",
      registrationYear: "2018",
      location: "Coimbatore",
    },
    description: "Lightweight racing bike."
  },
  {
    id: 3,
    name: "FEZ",
    category: "Motorcycle",
    price: 12000,
    originalPrice: 16000,
    image: fez,
    contact: "9123456780", // ✅ Added contact
    specs: {
      brand: "Hero",
      gears: "4 Speed",
      condition: "Very Good",
      kilometers: "30,000 km",
      mileage: "45 km/l",
      owners: 1,
      fuelType: "Petrol",
      registrationYear: "2017",
      location: "Madurai",
    },
    description: "Comfortable upright riding."
  },
  {
    id: 4,
    name: "Hero Honda",
    category: "Motorcycle",
    price: 9000,
    originalPrice: 14000,
    image: honda,
    contact: "9012345678", // ✅ Added contact
    specs: {
      brand: "Hero Honda",
      gears: "4 Speed",
      condition: "Good",
      kilometers: "40,000 km",
      mileage: "50 km/l",
      owners: 3,
      fuelType: "Petrol",
      registrationYear: "2016",
      location: "Trichy",
    },
    description: "Classic style with comfort."
  },
  {
    id: 5,
    name: "Electric Scooter",
    category: "Scooter",
    price: 35000,
    originalPrice: 45000,
    image: "https://images.unsplash.com/photo-1529429617124-95b109e86bb8?w=600",
    contact: "9988776655", // ✅ Added contact
    specs: {
      brand: "Trek",
      gears: "10 Speed",
      condition: "Like New",
      kilometers: "5,000 km",
      mileage: "100 km/charge",
      owners: 1,
      fuelType: "Electric",
      registrationYear: "2022",
      location: "Bangalore",
    },
    description: "Power-assisted electric bike."
  }
];

function FeaturedBikes() {
  const [allBikes, setAllBikes] = useState([]);
  const [category, setCategory] = useState("All");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 5000, max: 50000 });
  const [selectedBike, setSelectedBike] = useState(null);

  useEffect(() => {
    const storedBikes = JSON.parse(localStorage.getItem("bikesList") || "[]");
    const combinedBikes = [...initialBikes];
    storedBikes.forEach(storedBike => {
      if (!combinedBikes.some(bike => bike.id === storedBike.id)) {
        combinedBikes.push(storedBike);
      }
    });
    setAllBikes(combinedBikes);
  }, []);

  const brandsList = [...new Set(allBikes.map(bike => bike.specs.brand))];

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setCategory("All");
    setSelectedBrands([]);
    setPriceRange({ min: 5000, max: 50000 });
  };

  const filteredBikes = allBikes.filter(bike => {
    const matchesCategory = category === "All" || bike.category === category;
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(bike.specs.brand);
    const matchesPrice = bike.price >= priceRange.min && bike.price <= priceRange.max;
    return matchesCategory && matchesBrand && matchesPrice;
  });

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

  return (
    <div className="bikes-layout">
      {/* ✅ Filters Sidebar */}
      <aside className="filters-panel glass">
        <div className="filters-header">
          <h3>Filters</h3>
          <button className="clear-btn" onClick={clearFilters}>Clear All ✖</button>
        </div>

        {/* Category */}
        <div className="filter-group">
          <h4>Category</h4>
          <div className="btn-group">
            {["All", "Motorcycle", "Scooter"].map(cat => (
              <button
                key={cat}
                className={category === cat ? "active filter-btn" : "filter-btn"}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Budget */}
        <div className="filter-group">
          <h4>Budget</h4>
          <div className="range-values">
            <span>{formatINR(priceRange.min)}</span> – <span>{formatINR(priceRange.max)}</span>
          </div>
          <input
            type="range"
            min="5000"
            max="50000"
            step="1000"
            value={priceRange.min}
            onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
          />
          <input
            type="range"
            min="5000"
            max="100000"
            step="1000"
            value={priceRange.max}
            onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
          />
        </div>

        {/* Brands */}
        <div className="filter-group">
          <h4>Brands</h4>
          <ul className="brand-list">
            {brandsList.map(brand => (
              <li key={brand}>
                <label>
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                  />{" "}
                  {brand}
                </label>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ✅ Bikes Grid */}
      <div className="bikes-content">
        <h2>Premium Collection</h2>
        <div className="bikes-grid">
          {filteredBikes.map(bike => (
            <div key={bike.id} className="bike-card glass">
              <div className="bike-image">
                <img src={bike.image} alt={bike.name} />
                <div className="bike-overlay">
                  <button onClick={() => setSelectedBike(bike)} className="quick-view-btn">
                    👁️ Quick View
                  </button>
                </div>
                <div className="price-tag">{formatINR(bike.price)}</div>
              </div>
              <div className="bike-info">
                <h3>{bike.name}</h3>
                <div className="price-details">
                  <span className="current-price">{formatINR(bike.price)}</span>
                  <span className="original-price">{formatINR(bike.originalPrice)}</span>
                  <span className="discount">
                    {Math.round((1 - bike.price / bike.originalPrice) * 100)}% off
                  </span>
                </div>
                <div className="bike-specs-preview">
                  <span>{bike.specs.kilometers}</span> • <span>{bike.specs.registrationYear}</span> •{" "}
                  <span>{bike.specs.condition}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBikes.length === 0 && <p>No bikes found.</p>}
      </div>

      {/* ✅ Modal */}
      {selectedBike && (
        <div className="modal-overlay" onClick={() => setSelectedBike(null)}>
          <div className="modal-content glass" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedBike(null)}>×</button>

            <div className="modal-body-grid">
              {/* ✅ Left Side - Image */}
              <div className="modal-image">
                <img src={selectedBike.image} alt={selectedBike.name} />
              </div>

              {/* ✅ Right Side - Details */}
              <div className="modal-details">
                <h2>{selectedBike.name}</h2>

                {/* ✅ Price Section */}
                <div className="price-details">
                  <span className="current-price">{formatINR(selectedBike.price)}</span>
                  <span className="original-price">{formatINR(selectedBike.originalPrice)}</span>
                  <span className="discount">
                    {Math.round((1 - selectedBike.price / selectedBike.originalPrice) * 100)}% off
                  </span>
                </div>

                {/* ✅ Description */}
                <p className="bike-description">{selectedBike.description}</p>

                {/* ✅ Specifications */}
                <div className="specifications">
                  <h3>Specifications</h3>
                  <ul>
                    {Object.entries(selectedBike.specs).map(([key, value]) => (
                      <li key={key}>
                        <b>{key}:</b> {value}
                      </li>
                    ))}
                    {/* ✅ Added Contact Number inside specifications */}
                    <li><b>Contact:</b> {selectedBike.contact}</li>
                  </ul>
                </div>

                {/* ✅ Action Buttons */}
                <div className="modal-actions">
                  <button 
                    className="btn-primary"
                    onClick={() => {
                      const offer = prompt("Enter your offer price (INR):");
                      if (offer) {
                        alert(`Your offer of ₹${offer} has been sent to the seller!`);
                      }
                    }}
                  >
                    Make an Offer
                  </button>

                  <button 
                    className="btns-secondary"
                    onClick={() => {
                      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
                      if (!wishlist.some(item => item.id === selectedBike.id)) {
                        wishlist.push(selectedBike);
                        localStorage.setItem("wishlist", JSON.stringify(wishlist));
                        alert(`${selectedBike.name} added to your wishlist!`);
                      } else {
                        alert(`${selectedBike.name} is already in your wishlist!`);
                      }
                    }}
                  >
                    Add to Wishlist
                  </button>

                  <button 
                    className="btn-contact"
                    onClick={() => {
                      const phoneNumber = selectedBike.contact;
                      const message = `Hi, I am interested in your ${selectedBike.name}`;
                      const whatsappURL = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(message)}`;
                      window.open(whatsappURL, "_blank");
                    }}
                  >
                    Contact Seller
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FeaturedBikes;

