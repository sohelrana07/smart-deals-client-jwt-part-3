import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";

const MyBids = () => {
  const { users } = use(AuthContext);
  const [bids, setBids] = useState([]);

  // console.log("Token", users.accessToken);

  useEffect(() => {
    if (users?.email) {
      fetch(`http://localhost:3000/bids?email=${users.email}`, {
        headers: {
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
          setBids(data);
        });
    }
  }, [users]);

  // useEffect(() => {
  //   if (users?.email) {
  //     fetch(`http://localhost:3000/bids?email=${users.email}`, {
  //       headers: {
  //         authorization: `Bearer ${users.accessToken}`,
  //       },
  //     })
  //       .then((res) => res.json())
  //       .then((data) => {
  //         console.log(data);
  //         setBids(data);
  //       });
  //   }
  // }, [users]);

  const handleDeleteBid = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        // delete bid data from database
        fetch(`http://localhost:3000/bids/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after delete bid", data);
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your bid has been deleted.",
                icon: "success",
              });
              const remaining = bids.filter((bidData) => bidData._id !== id);
              setBids(remaining);
            }
          });
      }
    });
  };

  return (
    <div className="p-10 mt-12">
      <h1 className="text-4xl font-bold text-center mb-10">
        {" "}
        My Bids: <span className="text-gradient">{bids?.length}</span>
      </h1>

      <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg border border-gray-100 shadow-sm mt-10">
        <table className="table">
          {/* Table Head */}
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Seller</th>
              <th>Bid Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {bids?.map((bid, index) => (
              <tr key={bid?._id} className="hover:bg-gray-50">
                {/* SL No */}
                <td className="font-medium text-gray-700">{index + 1}</td>

                {/* Product Section */}
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-md bg-gray-200 overflow-hidden flex items-center justify-center">
                      <img
                        src={bid?.product_image}
                        alt={bid?.product_name || "Product"}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {bid?.product_name || "N/A"}
                      </h4>
                      <p className="text-sm text-gray-500">
                        ${bid?.product_price || "0.00"}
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
                          src={bid?.buyer_image}
                          alt={bid?.buyer_name || "Seller"}
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">
                        {bid?.buyer_name || "Unknown"}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {bid?.buyer_email || "No Email"}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Bid Price */}
                <td className="font-semibold text-gray-700">
                  ${bid?.bid_price || "0"}
                </td>

                <td>
                  {bid?.status === "pending" ? (
                    <div className="badge badge-warning">{bid?.status}</div>
                  ) : (
                    <div className="badge badge-success">{bid?.status}</div>
                  )}
                </td>

                {/* Actions */}
                <td>
                  <button
                    onClick={() => handleDeleteBid(bid._id)}
                    className="btn btn-sm btn-outline border-[#FF3D00]  text-[#FF3D00] hover:bg-[#FF3D00] hover:text-white"
                  >
                    Remove Bid
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* jk vai customize this one */}
      {/* <div className="overflow-x-auto  my-40">
          <table className="table">
         
            <thead>
              <tr>
                <th>Sl No.</th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Status</th>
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
                  <td><div className="badge badge-warning">{bid.status}</div></td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div> */}
    </div>
  );
};

export default MyBids;
