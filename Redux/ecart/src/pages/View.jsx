import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck, faHeart, faCartShopping, faStar } from "@fortawesome/free-solid-svg-icons";
import Header from "../components/Header";

function View() {
  return (
    <div className="font-[Poppins]">
      {/* Navbar */}
      <Header/>

      {/* Product Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 md:px-20 py-10 items-center">
        {/* Product Image */}
        <div className="flex flex-col items-center">
          <img
            src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR5Jry3WOpzt5ibO2Brqb25_eMcDaN5AqZXTxs2g9HajmeSPxXipEjNJlHfbdYWH_V1MUjvRpt_88DPvEjBpaA6ZFndxMebkdy3TyovOU-4MAF6HIKt-vU5dBY"
            alt="Essence Mascara"
            className="max-h-96 object-contain"
          />
          <div className="flex gap-4 mt-8">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition">
              ADD TO WISHLIST
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-green-700 transition">
              ADD TO CART
            </button>
          </div>
        </div>

        {/* Product Details */}
        <div>
          <h2 className="text-2xl font-bold mb-0 p-15">Essence Mascara Lash Princess</h2>
          <p className="text-red-600 text-lg font-semibold mb-2">$ 9.99</p>
          <p className="text-sm mb-1">
            <strong>Brand :</strong> Essence
          </p>
          <p className="text-sm mb-1">
            <strong>Category :</strong> beauty
          </p>
          <p className="text-sm mb-2">
            <strong>Description :</strong> The Essence Mascara Lash Princess is a popular mascara known for its
            volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free
            formula.
          </p>

          {/* Reviews */}
          <div className="mt-2">
            <h3 className="font-bold mb-3 text-lg">Client Reviews</h3>

            <div className="bg-gray-50 rounded-md px-4 py-2 mb-2">
              <p className="font-semibold">Eleanor Collins :</p>
              <p className="text-sm">Would not recommend!!</p>
              <p className="text-sm">
                Rating : <FontAwesomeIcon icon={faStar} className="text-yellow-400" /> 3
              </p>
            </div>

            <div className="bg-gray-50 rounded-md px-4 py-2 mb-2">
              <p className="font-semibold">Lucas Gordon :</p>
              <p className="text-sm">Very satisfied!!</p>
              <p className="text-sm">
                Rating : <FontAwesomeIcon icon={faStar} className="text-yellow-400" /> 4
              </p>
            </div>

            <div className="bg-gray-50 rounded-md px-4 py-2">
              <p className="font-semibold">Eleanor Collins :</p>
              <p className="text-sm">Highly impressed!!</p>
              <p className="text-sm">
                Rating : <FontAwesomeIcon icon={faStar} className="text-yellow-400" /> 5
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default View