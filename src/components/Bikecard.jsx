import React from 'react';

function BikeCard({ bike }) {
  return (
    <article className="card bike">
      <img src={bike.image} alt={bike.name} loading="lazy" />
      <div className="info">
        <div className="row">
          <h3>{bike.name}</h3>
          <span className="price">₹{bike.price.toLocaleString('en-IN')}</span>
        </div>
        <div className="meta">
          {bike.brand} • {bike.year} • {bike.km.toLocaleString()} km • {bike.location}
        </div>
        <div>
          {bike.highlights.map((highlight, index) => (
            <span key={index} className="badge">{highlight}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default BikeCard;