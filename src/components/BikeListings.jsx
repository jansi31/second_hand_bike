function BrandsSection() {
  const brands = [
    "TVS", "Suzuki", "Honda", "Hero", "Yamaha", "Bajaj", 
    "Royal Enfield", "KTM", "Kawasaki", "Harley-Davidson",
    "Vespa", "Ducati", "BMW", "Aprilia", "Benelli"
  ];

  return (
    <section className="brands">
      <div className="container">
        <h2 className="brands-title">Popular Brands</h2>
        <div className="brands-container">
          {brands.map((brand, index) => (
            <div 
              key={index} 
              className="brand-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="brand-logo-placeholder">
                {brand.charAt(0)}
              </div>
              <span className="brand-name">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsSection;