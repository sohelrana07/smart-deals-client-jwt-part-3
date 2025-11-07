import React, { Suspense } from "react";
import LatestProducts from "../LetestProducts/LatestProducts";
import Hero from "../Hero/Hero";

const latestProductsPromise = fetch(
  "http://localhost:3000/latest-products"
).then((res) => res.json());

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <Suspense fallback={<p>Loading....</p>}>
        <LatestProducts
          latestProductsPromise={latestProductsPromise}
        ></LatestProducts>
      </Suspense>
    </div>
  );
};

export default Home;
