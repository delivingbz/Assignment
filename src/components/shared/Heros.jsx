import React from "react";
import hero from "../../assets/bg-hero.jpg";
import model from "../../assets/model-1.png";

const Heros = () => {
  return (
    <div>
      <div
        className="bg-cover bg-center h-full w-full flex items-center justify-center"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="grid grid-cols-2 gap-4 mx-20 mt-60">
          <div>
            <h1 className="text-8xl font-bold tracking-wider text-[#01e281] mb-10">
              XtraSupermarket
            </h1>
            <span className="font-semibold text-7xl tracking-normal mb-10 block">
              Fresher. Faster. Better.
            </span>
            <p className="text-[#818c96] text-4xl leading-20 mb-6">
              Your one-stop shop for all your daily needs. Discover amazing
              deals and unbeatable prices on groceries, household essentials,
              and more.
            </p>
            <div className="flex flex-row gap-7">
              <div>
                <button className="bg-[#122d40] text-white px-6 py-3 rounded-full text-xl font-semibold hover:bg-[#204560] transition duration-300">
                  Get Started
                </button>
              </div>
              <div>
                <button className="bg-[#01e281] text-white px-6 py-3 rounded-full text-xl font-semibold hover:bg-green-600 transition duration-300">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
          <div className="">
            <img src={model} alt="model" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heros;
