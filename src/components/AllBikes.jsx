import React, { useState, useMemo } from "react";
import "./AllBikes.css";

function AllBikes({ bikes }) {
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState(null);

  const priceRanges = [
    { id: 1, label: "Under ₹10,000", min: 0, max: 10000 },
    { id: 2, label: "₹10,000 - ₹20,000", min: 10000, max: 20000 },
    { id: 3, label: "₹20,000 - ₹30,000", min: 20000, max: 30000 },
    { id: 4, label: "Over ₹30,000", min: 30000, max: Infinity },
  ];

  const brands = [...new Set(bikes.map(b => b.specs.brand))];
  const types = [...new Set(bikes.map(b => b.type || "Classic"))]; // assign default type Classic

  const filteredBikes = useMemo(() => {
    let result = bikes;

    if (selectedPriceRange) {
      result = result.filter(
        bike => bike.price >= selectedPriceRange.min && bike.price <= selectedPriceRange.max
      );
    }

    if (selectedBrand) {
      result = result.filter(bike => bike.specs.brand === selectedBrand);
    }

    if (selectedType) {
      result = result.filter(bike => (bike.type || "Classic") === selectedType);
    }

    if (searchQuery) {
      result = result.filter(bike => bike.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (sortOption) {
      if (sortOption === "price-low-high") {
        result = result.sort((a, b) => a.price - b.price);
      } else if (sortOption === "price-high-low") {
        result = result.sort((a, b) => b.price - a.price);
      } else if (sortOption === "newest") {
        result = result.sort((a, b) => (b.id - a.id));
      }
    }

    return result;
  }, [bikes, selectedPriceRange, selectedBrand, selectedType, searchQuery, sortOption]);

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

  return (
    <section className="all-bikes-page">
      <div className="container">
        <h2>All Bikes</h2>

        {/* Search & Sort */}
        <div className="search-sort">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select onChange={(e) => setSortOption(e.target.value)} value={sortOption || ""}>
            <option value="">Sort By</option>
            <option value="price-low-high">Price: Low → High</option>
            <option value="price-high-low">Price: High → Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        {/* Filters */}
        <div className="filters">
          <div className="filter-group">
            <h4>Filter by Price</h4>
            {priceRanges.map(range => (
              <button
                key={range.id}
                className={selectedPriceRange?.id === range.id ? "active" : ""}
                onClick={() => setSelectedPriceRange(range)}
              >
                {range.label}
              </button>
            ))}
            {selectedPriceRange && <button onClick={() => setSelectedPriceRange(null)}>Clear</button>}
          </div>

          <div className="filter-group">
            <h4>Filter by Brand</h4>
            {brands.map(brand => (
              <button
                key={brand}
                className={selectedBrand === brand ? "active" : ""}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </button>
            ))}
            {selectedBrand && <button onClick={() => setSelectedBrand(null)}>Clear</button>}
          </div>

          <div className="filter-group">
            <h4>Filter by Type</h4>
            {types.map(type => (
              <button
                key={type}
                className={selectedType === type ? "active" : ""}
                onClick={() => setSelectedType(type)}
              >
                {type}
              </button>
            ))}
            {selectedType && <button onClick={() => setSelectedType(null)}>Clear</button>}
          </div>
        </div>

        {/* Bikes Grid */}
        <div className="bikes-grid">
          {filteredBikes.length === 0 && <p>No bikes match your filters.</p>}
          {filteredBikes.map((bike, index) => (
            <div key={bike.id} className="bike-card" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="bike-image">
                <img src={bike.image} alt={bike.name} />
                <div className="overlay">Quick View</div>
              </div>
              <h3>{bike.name}</h3>
              <p>{formatINR(bike.price)}</p>
              <p>{bike.specs.brand} • {bike.specs.gears}</p>
              <span className="bike-type">{bike.type || "Classic"}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AllBikes;
