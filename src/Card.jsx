import React, { forwardRef } from "react";
import "./Card.css";

const Card = forwardRef(({ icon, title, desc, style }, ref) => (
  <div className="card" ref={ref} style={style}>
    <div className="card-icon">{icon}</div>
    <h2>{title}</h2>
    <p>{desc}</p>
  </div>
));

export default Card;
