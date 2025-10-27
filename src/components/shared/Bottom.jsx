import React from "react";
import Logo from "../../assets/logo-sm.png";

const Bottom = () => {
  return (
    <div>
      <div className="bg-[#122d40] flex flex-row justify-between mt-10 text-white text-center items-center px-32 py-20 gap-10">
        {/* footer left */}
        <div className="w-full h-96 border-2 border-[#818c96] p-16 rounded-r-4xl">
          <img src={Logo} alt="logo" />
          <p className="text">
            “Be who you are and say what you feel, because those who mind don't
            matter, and those who matter don't mind.”
          </p>
        </div>
        {/* footer left end */}

        {/* footer center */}
        <div className="w-full h-96 border-2 border-[#818c96] p-16 rounded-4xl">
          <h3 className="text-lg font-semibold mb-2">Customer Service</h3>
          <ul>
            <li>Contact Us</li>
            <li>Returns</li>
            <li>Shipping Info</li>
          </ul>
        </div>
        {/* footer center end */}

        {/* footer right */}
        <div className="w-full h-96 border-2 border-[#818c96] p-16 rounded-l-4xl">
          <h3 className="text-lg font-semibold mb-2">About Us</h3>
          <p>Learn more about our company and values.</p>
        </div>

        {/* footer right end */}
      </div>
      <p className="text-center">
        © 2023 XtraSupermarket. All rights reserved.
      </p>
    </div>
  );
};

export default Bottom;
