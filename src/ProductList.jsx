import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: '/images/snake-plant.svg',
        description: 'Produces oxygen at night and filters airborne toxins effortlessly.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: '/images/spider-plant.svg',
        description: 'Resilient cascading foliage that removes formaldehyde and xylene.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image: '/images/peace-lily.svg',
        description: 'Elegant white spathes paired with glossy leaves that purify indoor air.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image: '/images/boston-fern.svg',
        description: 'Lush feathery fronds that add natural humidity and filter indoor pollutants.',
        cost: '$20',
      },
      {
        name: 'Rubber Plant',
        image: '/images/rubber-plant.svg',
        description: 'Bold burgundy-green leaves prized for absorbing indoor contaminants.',
        cost: '$24',
      },
      {
        name: 'Aloe Vera',
        image: '/images/aloe-vera.svg',
        description: 'Soothing medicinal succulent that purifies air and thrives in bright light.',
        cost: '$14',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: '/images/lavender.svg',
        description: 'Calming violet blooms with a soothing scent ideal for sunny windowsills.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image: '/images/jasmine.svg',
        description: 'Sweet-smelling star-shaped blossoms that bring natural fragrance indoors.',
        cost: '$22',
      },
      {
        name: 'Rosemary',
        image: '/images/rosemary.svg',
        description: 'Woody Mediterranean herb with pine-like aroma great for cooking and decor.',
        cost: '$15',
      },
      {
        name: 'Mint',
        image: '/images/mint.svg',
        description: 'Crisp, refreshing leaves perfect for herbal teas and kitchen gardens.',
        cost: '$12',
      },
      {
        name: 'Lemon Balm',
        image: '/images/lemon-balm.svg',
        description: 'Vibrant citrus-scented foliage that uplifts mood and brightens any room.',
        cost: '$14',
      },
      {
        name: 'Eucalyptus',
        image: '/images/eucalyptus.svg',
        description: 'Silvery-green aromatic leaves known for their clean, spa-like fragrance.',
        cost: '$25',
      },
    ],
  },
  {
    category: 'Low Maintenance & Succulents',
    plants: [
      {
        name: 'ZZ Plant',
        image: '/images/zz-plant.svg',
        description: 'Virtually indestructible glossy foliage that tolerates low light and dry spells.',
        cost: '$22',
      },
      {
        name: 'Golden Pothos',
        image: '/images/pothos.svg',
        description: 'Fast-growing trailing vine with marbled leaves, ideal for shelves and hangers.',
        cost: '$14',
      },
      {
        name: 'Jade Plant',
        image: '/images/jade-plant.svg',
        description: 'Classic lucky succulent with thick, coin-shaped leaves and sturdy stems.',
        cost: '$16',
      },
      {
        name: 'Echeveria',
        image: '/images/echeveria.svg',
        description: 'Compact geometric rosette succulent in soft sage tones for sunny desks.',
        cost: '$11',
      },
      {
        name: 'Cast Iron Plant',
        image: '/images/cast-iron-plant.svg',
        description: 'Ultra-hardy evergreen foliage that thrives even in shaded corners.',
        cost: '$26',
      },
      {
        name: 'Haworthia',
        image: '/images/haworthia.svg',
        description: 'Petite striped succulent well suited for bright tabletops and small pots.',
        cost: '$13',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isPlantInCart = (plantName) => cartItems.some((item) => item.name === plantName);

  return (
    <div className="product-page">
      <nav className="navbar">
        <div className="navbar-brand">
          <a href="#home" onClick={handleHomeClick} className="brand-link">
            <img src="/images/nursery-bg.svg" alt="Paradise Nursery Logo" className="brand-logo" />
            <div>
              <h3>Paradise Nursery</h3>
              <p>Where Green Meets Serenity</p>
            </div>
          </a>
        </div>

        <div className="navbar-links">
          <a href="#home" onClick={handleHomeClick} className="nav-link">
            Home
          </a>
          <a
            href="#plants"
            onClick={handlePlantsClick}
            className={`nav-link ${!showCart ? 'active' : ''}`}
          >
            Plants
          </a>
          <a
            href="#cart"
            onClick={handleCartClick}
            className={`cart-link ${showCart ? 'active' : ''}`}
            aria-label="Shopping Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="cart-icon"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="cart-label">Cart</span>
            <span className="cart-quantity-count">{totalCartQuantity}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <main className="product-grid">
          {plantsArray.map((categoryGroup) => (
            <section key={categoryGroup.category} className="category-section">
              <div className="category-header">
                <h2>{categoryGroup.category}</h2>
              </div>
              <div className="product-list">
                {categoryGroup.plants.map((plant) => {
                  const added = isPlantInCart(plant.name);
                  return (
                    <article key={plant.name} className="product-card">
                      <img src={plant.image} alt={plant.name} className="product-image" />
                      <h3 className="product-title">{plant.name}</h3>
                      <p className="product-cost">{plant.cost}</p>
                      <p className="product-description">{plant.description}</p>
                      <button
                        type="button"
                        className={`product-button ${added ? 'added-to-cart' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
