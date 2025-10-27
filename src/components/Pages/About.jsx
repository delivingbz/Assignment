//import React, { useState } from "react";
import Header from "../shared/Header";
import Bottom from "../shared/Bottom";

const About = () => {
  // const [counter, setCounter] = useState(0);

  // const handleCounter = () => {
  //   setCounter(counter + 1);
  // };

  return (
    <div>
      <div>
        <Header />
      </div>

      <div>
        <h1 className="text-4xl font-bold text-center my-10 mt-28">About Us</h1>
        <p className="text-center text-lg mx-40 mb-6">
          Welcome to XtraSupermarket! We are dedicated to providing you with the
          best online shopping experience. Our platform offers a wide range of
          products, competitive prices, and exceptional customer service.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-center my-6">Our Mission</h2>
        <p className="text-center text-lg mx-40 mb-6">
          Our mission is to make online shopping accessible and enjoyable for
          everyone. We strive to offer a seamless shopping experience, from
          browsing to checkout, and we are constantly working to improve our
          platform.
        </p>
      </div>

      <div>
        <Bottom />
      </div>
    </div>
  );
};

export default About;
