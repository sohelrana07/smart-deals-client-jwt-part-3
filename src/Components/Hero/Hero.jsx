import React from "react";
import { IoSearch } from "react-icons/io5";

const Hero = () => {
  return (
    <div className="flex flex-col justify-center text-center gap-8 bg-gradient-to-r from-[#FFE6FD] to-[#E0F8F5] py-20 px-8">
      <h1 className="text-4xl md:text-6xl font-bold">
        Deal your{" "}
        <span className="text-gradient">
          Products <br />
          in a Smart way !
        </span>
      </h1>
      <h3 className="text-secondary text-xl">
        SmartDeals helps you sell, resell, and shop from trusted local sellers —
        all in one place!
      </h3>

      {/* <div className="relative w-full max-w-md mx-auto">
        <label className="input border border-purple-600 bg-white mx-auto">
          <input type="search" required placeholder="Search for products...." />
        </label>
        <button className="absolute top-1/2 right-0 transform -translate-y-1/2 btn btn-primary rounded-tr-3xl rounded-br-3xl rounded-tl-none rounded-bl-none">
          {" "}
          <IoSearch size={19} />
        </button>
      </div> */}

      <div className="relative w-full max-w-xs md:max-w-md mx-auto">
        <input
          type="search"
          required
          placeholder="Search for products...."
          className="w-full border border-purple-600 rounded-full py-2 px-4 pr-12 focus:outline-none"
        />
        <button className="absolute top-1/2 right-0 transform -translate-y-1/2 btn btn-primary rounded-tr-3xl rounded-br-3xl rounded-tl-none rounded-bl-none px-6">
          <IoSearch size={19} />
        </button>
      </div>

      <div className="flex gap-5 mx-auto">
        <button className="btn btn-primary">Watch All Products</button>
        <button className="btn border border-purple-600 hover:bg-pink-600 hover:text-white hover:border-orange-600">
          Post an Product
        </button>
      </div>
    </div>
  );
};

export default Hero;
