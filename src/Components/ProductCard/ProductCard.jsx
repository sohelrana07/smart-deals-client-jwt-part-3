import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  const { _id, title, price_min, price_max, image } = product;

  return (
    <div className="card bg-base-100 shadow-sm border border-gray-100 hover:shadow-md transition p-4">
      <figure className="w-full h-60 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full rounded-md bg-gray-300"
        />
      </figure>
      <div className="mt-4">
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
        <p className="text-gradient font-semibold text-sm mt-1">
          ${price_min} - {price_max}
        </p>

        <div className="card-actions mt-3">
          <Link
            to={`/productsDetails/${_id}`}
            className="btn w-full btn-outline text-gradient border-purple-400 "
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
