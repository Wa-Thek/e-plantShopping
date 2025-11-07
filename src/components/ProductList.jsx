import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";
import "./ProductList.css";

const ProductList = () => {
  const dispatch = useDispatch();
  const [addedToCart, setAddedToCart] = useState({});
  const [imageErrors, setImageErrors] = useState({});

  // Plant data with proper image paths
  const plantsArray = [
    {
      category: "Air Purifying Plants",
      name: "Snake Plant",
      image:
        "https://res.cloudinary.com/dlxwavp7j/image/upload/v1762542180/snake_plant_gi98mr.jpg",
      description:
        "Produces oxygen at night, improving air quality. Perfect for bedrooms.",
      cost: "$15",
      onSale: true,
    },
    {
      category: "Air Purifying Plants",
      name: "Spider Plant",
      image:
        "https://res.cloudinary.com/dlxwavp7j/image/upload/v1762542180/spider_plant_tfmxdl.jpg",
      description:
        "Filters formaldehyde and xylene from the air. Easy to care for.",
      cost: "$12",
      onSale: true,
    },
    {
      category: "Air Purifying Plants",
      name: "Peace Lily",
      image:
        "https://res.cloudinary.com/dlxwavp7j/image/upload/v1762542179/peacy_lily_qnqyv4.jpg",
      description:
        "Removes mold spores and purifies the air. Beautiful white flowers.",
      cost: "$18",
      onSale: true,
    },
    {
      category: "Aromatic Plants",
      name: "Lavender",
      image:
        "https://res.cloudinary.com/dlxwavp7j/image/upload/v1762542181/lavender_nibmz2.jpg",
      description:
        "Calming fragrance that promotes relaxation and reduces stress.",
      cost: "$14",
      onSale: false,
    },
    {
      category: "Aromatic Plants",
      name: "Jasmine",
      image:
        "https://res.cloudinary.com/dlxwavp7j/image/upload/v1762542179/jasmine_wsahod.jpg",
      description:
        "Sweet fragrance that blooms at night. Perfect for indoor gardens.",
      cost: "$16",
      onSale: true,
    },
    {
      category: "Medicinal Plants",
      name: "Aloe Vera",
      image:
        "https://res.cloudinary.com/dlxwavp7j/image/upload/v1762542179/aloe_vera_h36xlg.jpg",
      description:
        "Soothes burns and improves skin health. Low maintenance plant.",
      cost: "$13",
      onSale: true,
    },
    {
      category: "Medicinal Plants",
      name: "Peppermint",
      image:
        "https://res.cloudinary.com/dlxwavp7j/image/upload/v1762542181/peppermint_zcqlo2.jpg",
      description:
        "Aids digestion and provides fresh leaves for tea. Grows quickly.",
      cost: "$11",
      onSale: false,
    },
    {
      category: "Low Light Plants",
      name: "ZZ Plant",
      image:
        "https://res.cloudinary.com/dlxwavp7j/image/upload/v1762542180/zz_plant_hmgzhc.jpg",
      description:
        "Thrives in low light conditions and requires minimal watering.",
      cost: "$20",
      onSale: false,
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({
      ...prev,
      [plant.name]: true,
    }));

    // Reset the added state after 2 seconds
    setTimeout(() => {
      setAddedToCart((prev) => ({
        ...prev,
        [plant.name]: false,
      }));
    }, 2000);
  };

  const handleImageError = (plantName) => {
    console.log(`Image failed to load for: ${plantName}`);
    setImageErrors((prev) => ({
      ...prev,
      [plantName]: true,
    }));
  };

  // Group plants by category
  const plantsByCategory = plantsArray.reduce((acc, plant) => {
    if (!acc[plant.category]) {
      acc[plant.category] = [];
    }
    acc[plant.category].push(plant);
    return acc;
  }, {});

  return (
    <div className="product-list">
      <div className="product-header">
        <h1>Our Plants Collection</h1>
        <p>Discover the perfect plants for your home and lifestyle</p>
      </div>

      <div className="product-grid">
        {Object.entries(plantsByCategory).map(([category, plants]) => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="plants-container">
              {plants.map((plant) => (
                <div key={plant.name} className="plant-card">
                  <div className="plant-image">
                    {imageErrors[plant.name] ? (
                      <div className="image-placeholder">
                        <span className="plant-emoji">🌿</span>
                        <p className="plant-name">{plant.name}</p>
                      </div>
                    ) : (
                      <img
                        src={plant.image}
                        alt={plant.name}
                        onError={() => handleImageError(plant.name)}
                        loading="lazy"
                      />
                    )}
                    {plant.onSale && <div className="sale-badge">SALE</div>}
                  </div>
                  <div className="plant-info">
                    <h3>{plant.name}</h3>
                    <p className="plant-cost">{plant.cost}</p>
                    <p className="plant-description">{plant.description}</p>
                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                      className={`add-to-cart-btn ${
                        addedToCart[plant.name] ? "added" : ""
                      }`}
                    >
                      {addedToCart[plant.name]
                        ? "✓ Added to Cart"
                        : "Add to Cart"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
