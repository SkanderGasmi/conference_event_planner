import React from 'react';
import "./TotalCost.css";

const TotalCost = ({ totalCosts, ItemsDisplay, handleClick }) => {
  const total_amount = (totalCosts.venue || 0) + (totalCosts.av || 0) + (totalCosts.meals || 0);

  return (
    <div className="pricing-app">
      <div className="display_box">
        <div className="header">
          <h3 className="preheading">Total cost for the event</h3>
        </div>
        <div>
          <h2 id="pre_fee_cost_display" className="price">
            ${total_amount}
          </h2>
          <div className="render_items">
            <ItemsDisplay />
          </div>
          {handleClick && (
            <button onClick={handleClick} className="back-button">
              Back to Selection
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TotalCost;