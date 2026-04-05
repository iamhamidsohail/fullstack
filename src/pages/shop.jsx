import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Shop() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) =>
        console.error("Error while fetching data from API: " + err)
      );
  }, []);

  const addToCart = async (product) => {
    await fetch("http://localhost:5000/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }),
    });

    // direct cart page
    navigate("/cart");
  };

  return (
    <div className="w-full px-6 py-10 bg-gray-100">
      <h2 className="text-3xl font-semibold text-center mb-8">
        Our Products
      </h2>

      <div className="flex flex-wrap justify-center gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-64 bg-white shadow-md rounded-lg p-4 flex flex-col items-center"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-contain mb-4"
            />

            <h2 className="text-lg font-semibold mb-2 text-center">
              {product.title}
            </h2>

            <p className="text-gray-700 mb-3">
              <b>${product.price}</b>
            </p>

            <button
              onClick={() => addToCart(product)}
              className="bg-black text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;