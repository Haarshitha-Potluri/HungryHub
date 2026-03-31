import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <div className="hero">

        {/* <img src="/logo.jpeg" alt="logo" className="logo" /> */}

        <h1>Welcome to Hungry Hut ⚡🍔</h1>

        <p>
          Discover the best food around you.  
          Order instantly, track easily, and enjoy delicious meals at your doorstep.
        </p>

      </div>

      {/* FEATURES */}
      <div className="features">

        <div className="card">
          <h3>🍽 Explore Restaurants</h3>
          <p>Browse multiple restaurants and cuisines easily.</p>
        </div>

        <div className="card">
          <h3>⚡ Fast Ordering</h3>
          <p>Quick checkout and seamless ordering experience.</p>
        </div>

        <div className="card">
          <h3>📦 Track Orders</h3>
          <p>Stay updated with your order status in real time.</p>
        </div>

      </div>

    </div>
  );
}

export default Home;