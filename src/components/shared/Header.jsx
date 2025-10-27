import React from "react";
import logo from "../../assets/logo-sm.png";
import { CiSearch } from "react-icons/ci";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaShoppingBasket } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <div>
      <div className="bg-[#122d40] p-4 flex flex-row  items-center justify-between  h-64">
        {/* logo section */}
        <div>
          <img src={logo} alt="Logo" />
        </div>
        {/* logo section end */}

        <div className="flex flex-row justify-between items-center mx-16 gap-10">
          {/* search section / call to action */}
          <div>
            <div className="relative w-full max-w-sm  ">
              <CiSearch
                className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400 text-2xl"
                size={32}
              />
              <input
                type="text"
                placeholder="Search products..."
                className="border border-gray-300 rounded-2xl p-5 pl-10 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              />
            </div>
          </div>

          <div className=" flex flex-row items-center gap-8 mx-10">
            <div className="w-20 h-20 rounded-full border-2 border-white  flex items-center justify-center">
              <p>
                <BiSolidPhoneCall className="text-white " size={28} />
              </p>
            </div>
            <div className="text-white font-semibold text-2xl">
              <p>
                Call Center <br /> 081-2028-1694
              </p>
            </div>
            <div className="w-20 h-20 rounded-full border-2 border-white  flex items-center justify-center">
              <p>
                <FaShoppingBasket className="text-white " size={28} />
              </p>
            </div>
          </div>

          {/* search section / call to action end */}
        </div>

        <div className="flex flex-row items-center gap-6 px-6">
          <div className="w-24 h-24 rounded-full border-2 border-white  flex items-center justify-center">
            <FaRegHeart className=" text-white " size={28} />
          </div>

          <div className="w-24 h-24 rounded-full border-2 border-white  flex items-center justify-center">
            <FiUser className=" text-white " size={28} />
          </div>
        </div>
      </div>
      <div>
        <Navbar />
      </div>
    </div>
  );
};

export default Header;
