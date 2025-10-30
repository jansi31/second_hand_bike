function BrandsSection() {
  const brands = [
    "TVS", "Suzuki", "Honda", "Hero", "Yamaha", "Bajaj"
  ];

  return (
    <section className="brands" >
      <div className="container" style={{ marginTop: "-100px" }}>
        <h2 style={{marginTop:"50px"}}>Popular Brands</h2>
        <div className="brands-container">
          {brands.map((brand, index) => (
            <div key={index} className="brand-item">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsSection;