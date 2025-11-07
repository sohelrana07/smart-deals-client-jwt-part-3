import React, { use, useEffect, useRef, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { useLoaderData } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const { users } = use(AuthContext);
  const product = useLoaderData();
  const bidModalRef = useRef();
  const [bids, setBids] = useState([]);

  console.log(bids);

  // load bids data
  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${product._id}`, {
      headers: {
        authorization: `Bearer ${users.accessToken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setBids(data));
  }, [product, users]);

  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };

  const handleBidModalClose = () => {
    bidModalRef.current.close();
  };

  const handleBidSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const price = e.target.price.value;
    const contact = e.target.contact.value;
    const id = product._id;
    console.log({ id, name, email, price, contact });

    const newBid = {
      productId: id,
      buyer_name: name,
      buyer_email: email,
      buyer_image: users?.photoURL,
      buyer_contact: contact,
      bid_price: price,
      status: "pending",
    };

    // create bid data
    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after placing bid", data);
        if (data.insertedId) {
          e.target.reset();
          bidModalRef.current.close();

          // sweetAlert
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Your bid has been placed",
            showConfirmButton: false,
            timer: 1500,
          });

          // add the new bid to the state
          newBid._id = data.insertedId;
          const newBids = [...bids, newBid];
          newBids.sort((a, b) => Number(b.bid_price) - Number(a.bid_price));
          setBids(newBids);
        }
      });
  };

  return (
    <div className="mx-auto p-10 mt-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-6">
        {/* Left Section */}
        <div className="flex flex-col gap-6">
          {/* Product Image */}
          <div className="bg-gray-100 rounded-md overflow-hidden flex justify-center items-center shadow-sm">
            <img
              src={product.image}
              alt={product.title}
              className="object-contain w-full h-[350px]"
            />
          </div>

          {/* Product Description */}
          <div className="bg-base-100 rounded-md p-6 shadow-sm">
            <h3 className="font-semibold text-lg mb-4">Product Description</h3>

            <div className="flex flex-wrap gap-8 text-sm mb-4 border-b border-gray-400 pb-2">
              <p>
                <span className="text-primary font-semibold">Condition:</span>{" "}
                {product.condition}
              </p>
              <p>
                <span className="text-primary font-semibold">Usage Time:</span>{" "}
                {product.usage}
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col gap-5">
          {/* Back Button */}
          <button className="flex items-center text-gray-500 hover:text-primary transition mb-4">
            <IoArrowBack className="mr-2 text-lg" />
            Back To Products
          </button>

          {/* Product Title */}
          <h2 className="text-3xl font-semibold">{product.title}</h2>
          <p className="badge badge-outline text-xs mt-1">{product.category}</p>

          {/* Price Box */}
          <div className="bg-base-100 rounded-md p-5 shadow-sm">
            <p className="text-green-600 text-2xl font-semibold">
              ${product.price_min} - {product.price_max}
            </p>
            <p className="text-gray-500 text-sm mt-1">Price starts from</p>
          </div>

          {/* Product Details */}
          <div className="bg-base-100 rounded-md p-5 shadow-sm">
            <h3 className="font-semibold mb-3">Product Details</h3>
            <p className="text-sm mb-1">
              <span className="font-semibold">Product ID:</span> {product._id}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Posted:</span>{" "}
              {new Date(product.created_at).toLocaleDateString()}
            </p>
          </div>

          {/* Seller Info */}
          <div className="bg-base-100 rounded-md p-5 shadow-sm">
            <h3 className="font-semibold mb-3">Seller Information</h3>

            <div className="flex items-center gap-3 mb-3">
              <img
                src={product.seller_image}
                alt={product.seller_name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{product.seller_name}</p>
                <p className="text-sm text-gray-500">{product.email}</p>
              </div>
            </div>

            <p className="text-sm">
              <span className="font-semibold">Location:</span>{" "}
              {product.location}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Contact:</span>{" "}
              {product.seller_contact}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Status:</span>{" "}
              <span
                className={`badge ${
                  product.status === "pending"
                    ? "badge-warning"
                    : "badge-success"
                }`}
              >
                {product.status}
              </span>
            </p>
          </div>

          {/* Buy Button */}
          <button
            onClick={handleBidModalOpen}
            className="btn btn-primary w-full py-6"
          >
            I Want Buy This Product
          </button>

          {/* BidModal */}
          <dialog
            ref={bidModalRef}
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="modal-box">
              <h3 className="font-bold text-lg text-center mb-5">
                Give Seller Your Offered Price
              </h3>

              {/* form */}
              <form onSubmit={handleBidSubmit} className="space-y-4">
                {/* Buyer Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-gray-700">
                        Buyer Name
                      </span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      defaultValue={users?.displayName}
                      className="input input-bordered w-full"
                      readOnly
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-gray-700">
                        Buyer Email
                      </span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      defaultValue={users?.email}
                      className="input input-bordered w-full"
                      readOnly
                    />
                  </div>
                </div>

                {/* Offer Price */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-gray-700">
                      Place your Price
                    </span>
                  </label>
                  <input
                    type="text"
                    name="price"
                    placeholder="e.g. Artisan Roasters"
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                {/* Contact Info */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-gray-700">
                      Contact Info
                    </span>
                  </label>
                  <input
                    type="text"
                    name="contact"
                    placeholder="e.g. +1-555-1234"
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-4">
                  {/* <form method="dialog"> */}
                  <button
                    type="button"
                    onClick={handleBidModalClose}
                    className="btn btn-outline btn-sm text-gray-600 border-gray-300 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  {/* </form> */}
                  <button
                    type="submit"
                    className="btn btn-sm bg-purple-600 hover:bg-purple-700 text-white border-none"
                  >
                    Submit Bid
                  </button>
                </div>
              </form>
            </div>
          </dialog>
        </div>
      </div>

      <div className="mt-32">
        <h1 className="text-4xl font-bold text-left">
          {" "}
          Bids For This Products:{" "}
          <span className="text-gradient">{bids?.length}</span>
        </h1>

        <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg border border-gray-100 shadow-sm mt-10">
          <table className="table">
            {/* Table Head */}
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th>SL No</th>
                <th>Product</th>
                <th>Seller</th>
                <th>Bid Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {bids?.map((bidsItem, index) => (
                <tr key={bidsItem?._id} className="hover:bg-gray-50">
                  {/* SL No */}
                  <td className="font-medium text-gray-700">{index + 1}</td>

                  {/* Product Section */}
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-md bg-gray-200 overflow-hidden flex items-center justify-center">
                        <img
                          src={bidsItem?.product_image}
                          alt={bidsItem?.product_name || "Product"}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">
                          {bidsItem?.product_name || "N/A"}
                        </h4>
                        <p className="text-sm text-gray-500">
                          ${bidsItem?.product_price || "0.00"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Seller Section */}
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-circle w-10 h-10">
                          <img
                            src={bidsItem?.buyer_image}
                            alt={bidsItem?.buyer_name || "Seller"}
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">
                          {bidsItem?.buyer_name || "Unknown"}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {bidsItem?.buyer_email || "No Email"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Bid Price */}
                  <td className="font-semibold text-gray-700">
                    ${bidsItem?.bid_price || "0"}
                  </td>

                  {/* Actions */}
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-xs bg-green-100 text-green-700 hover:bg-green-200 border-none rounded-md">
                        Accept Offer
                      </button>
                      <button className="btn btn-xs bg-red-100 text-red-600 hover:bg-red-200 border-none rounded-md">
                        Reject Offer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* jk vai customize this  */}
        {/* <div className="overflow-x-auto  my-40">
          <table className="table">
         
            <thead>
              <tr>
                <th>Sl No.</th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
             
              {bids.map((bid, i) => (
                <tr key={i}>
                  <th>{i + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={users?.photoURL}
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.buyer_email}</td>
                  <td>{bid.bid_price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div> */}
      </div>
    </div>
  );
};

export default ProductDetails;
