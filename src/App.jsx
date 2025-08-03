import React, { useState, createContext, useContext, useEffect } from 'react';

// Create a context for the cart state
const CartContext = createContext();

// Dummy data for food items with categories
const foodItemsData = [
  {
    id: 'f1',
    name: 'Delicious Pizza',
    description: 'Classic pepperoni pizza with extra cheese.',
    price: 12.99,
    category: 'Pizza',
    imageUrl: 'images/pizza.jpg'
  },
  {
    id: 'f2',
    name: 'Spicy Burger',
    description: 'Juicy beef patty with jalapenos and special sauce.',
    price: 9.50,
    category: 'Burger',
    imageUrl: 'images/burger.jpg'
  },
  {
    id: 'f3',
    name: 'Vegan Salad',
    description: 'Fresh greens, avocado, and a lemon vinaigrette.',
    price: 7.25,
    category: 'Salad',
    imageUrl: 'images/salad.jpg'
  },
  {
    id: 'f4',
    name: 'Sushi Pl4tter',
    description: 'Assorted fresh sushi and sashimi.',
    price: 18.75,
    category: 'Sushi',
    imageUrl: 'images/sushi.jpg'
  },
  {
    id: 'f5',
    name: 'Pasta Carbonara',
    description: 'Creamy pasta with crispy bacon and parmesan.',
    price: 14.00,
    category: 'Pasta',
    imageUrl: 'images/spaghetti.jpg'
  },
  {
    id: 'f6',
    name: 'Chicken Wings',
    description: 'Crispy chicken wings with your choice of sauce.',
    price: 10.99,
    category: 'Appetizers',
    imageUrl: 'images/chicken.jpg'
  },
  {
    id: 'f7',
    name: 'Cheesecake',
    description: 'Rich and creamy New York style cheesecake.',
    price: 6.50,
    category: 'Desserts',
    imageUrl: 'images/Cheesecake.jpg'
  },
  {
    id: 'f8',
    name: 'Coca-Cola',
    description: 'Refreshing Coca-Cola.',
    price: 2.00,
    category: 'Drinks',
    imageUrl: 'images/Coca-Cola.jpg'
  },
  // --- New Food Items Added Below ---
  {
    id: 'f9',
    name: 'Mushroom Risotto',
    description: 'Creamy Arborio rice with wild mushrooms and truffle oil.',
    price: 16.50,
    category: 'Pasta', // Assuming Pasta category for Risotto for simplicity
    imageUrl: 'images/Mushroom Risotto.jpg'
  },
  {
    id: 'f10',
    name: 'Fish Tacos',
    description: 'Crispy battered fish, fresh slaw, and a zesty crema in soft tortillas.',
    price: 11.75,
    category: 'Appetizers', // Can be a main, but fits appetizer for variety
    imageUrl: 'images/Fish Tacos.jpg'
  },
  {
    id: 'f11',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    price: 8.00,
    category: 'Desserts',
    imageUrl: 'images/lavacake.jpg'
  },
  {
    id: 'f12',
    name: 'Lemonade',
    description: 'Freshly squeezed lemonade, perfectly tart and sweet.',
    price: 3.50,
    category: 'Drinks',
    imageUrl: 'images/Lemonade.jpg'
  },
  {
    id: 'f13',
    name: 'BBQ Ribs',
    description: 'Slow-cooked tender pork ribs smothered in smoky BBQ sauce.',
    price: 22.00,
    category: 'Appetizers', // Can be a main, but fits appetizer for variety
    imageUrl: 'images/BBQ Ribs.jpg'
  },
  {
    id: 'f14',
    name: 'Caprese Skewers',
    description: 'Cherry tomatoes, fresh mozzarella, and basil drizzled with balsamic glaze.',
    price: 6.00,
    category: 'Appetizers',
    imageUrl: 'images/Caprese Skewers.jpg'
  },
  {
    id: 'f15',
    name: 'Spaghetti Bolognese',
    description: 'Rich meat sauce served over al dente spaghetti.',
    price: 13.50,
    category: 'Pasta',
    imageUrl: 'images/Spaghetti Bolognese.jpg'
  },
];

// Get unique categories from food items
const allCategories = ['All', ...new Set(foodItemsData.map(item => item.category))];

// Cart Provider component to manage cart state
const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false); // State for loading during checkout
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false); // New state for login modal

  // Function to add an item to the cart
  const addItemToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((i) => i.id === item.id);

      if (existingItemIndex > -1) {
        // If item exists, update its quantity
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += 1;
        return updatedItems;
      } else {
        // If item is new, add it with quantity 1
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  };

  // Function to remove an item from the cart (decrement quantity or remove)
  const removeItemFromCart = (id) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((i) => i.id === id);
      if (existingItemIndex === -1) return prevItems; // Item not found

      const updatedItems = [...prevItems];
      if (updatedItems[existingItemIndex].quantity === 1) {
        // If quantity is 1, remove the item completely
        return prevItems.filter((item) => item.id !== id);
      } else {
        // If quantity is more than 1, decrement quantity
        updatedItems[existingItemIndex].quantity -= 1;
        return updatedItems;
      }
    });
  };

  // Function to increase item quantity in cart
  const increaseItemQuantity = (id) => {
    setCartItems((prevItems) => {
      return prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      );
    });
  };

  // Function to decrease item quantity in cart
  const decreaseItemQuantity = (id) => {
    setCartItems((prevItems) => {
      return prevItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
      ).filter(item => item.quantity > 0); // Remove if quantity becomes 0
    });
  };

  // Function to delete an item completely from the cart
  const deleteItemFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };


  // Function to calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Function to clear the cart
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItemToCart,
        removeItemFromCart,
        increaseItemQuantity,
        decreaseItemQuantity,
        deleteItemFromCart, // Added the new delete function
        totalAmount,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isCheckoutModalOpen,
        setIsCheckoutModalOpen,
        isPlacingOrder,
        setIsPlacingOrder,
        isLoginModalOpen, // Added
        setIsLoginModalOpen, // Added
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Header component
const Header = () => { // Removed setCurrentPage prop
  const { cartItems, setIsCartOpen, setIsLoginModalOpen } = useContext(CartContext);
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 w-full bg-blue-100 shadow-xl z-50">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <h1 className=" font-semibold text-black-400">Foodie Express</h1>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex flex-grow justify-center space-x-8 text-lg font-medium">
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-400 transition duration-300 ease-in-out">
              Home
            </a>
          </li>
          <li>
            <a href="#categories-section" className="text-gray-700 hover:text-blue-400 transition duration-300 ease-in-out">
              Categories
            </a>
          </li>
          <li>
            <a href="#menu-section" className="text-gray-700 hover:text-blue-400 transition duration-300 ease-in-out">
              Menu
            </a>
          </li>
          <li>
            <a href="#footer-section" className="text-gray-700 hover:text-blue-400 transition duration-300 ease-in-out">
              Contact
            </a>
          </li>
        </ul>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4">
            <button
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center bg-black hover:bg-gray-800 text-blue-900 font-semibold py-3 px-6 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                Login
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center bg-blue-800 hover:bg-blue-900 text-blue-900 font-semibold py-3 px-6 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              My Cart
              {totalCartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </button>
        </div>
      </nav>
    </header>
  );
};

// Hero Section Component
const HeroSection = ({ searchTerm, setSearchTerm }) => {
  const handleSearch = () => {
    // In a real app, this might trigger a data fetch based on searchTerm
    console.log("Searching for:", searchTerm);
    // For this demo, the FoodList component will automatically filter based on searchTerm
  };

  return (
    <section className="relative bg-blue-200 text-gray-900 py-24 md:py-32 overflow-hidden flex items-center justify-center min-h-[calc(100vh-96px)]">
      {/* Background Video Overlay */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-20"
        poster="https://placehold.co/1200x800/A7D9F5/FFFFFF?text=Food+Background" // Fallback image for video
      >
        {/*
          IMPORTANT: Replace the src below with the URL of your actual food-related video.
          Finding a directly embeddable, royalty-free food video URL can be challenging.
          This is a generic video for demonstration purposes.
        */}
        <source src="images/PixVerse_V4.5_Image_Text_360P_several_food_pre.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Background Overlay Text */}
      <div className="absolute inset-0 flex items-center justify-center z-0 opacity-10 pointer-events-none">
        <span className="text-8xl md:text-[10rem] lg:text-[15rem] font-extrabold text-blue-300 select-none">
          Delicious Food Delivered
        </span>
      </div>


      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Delicious Food, Delivered Fast!
        </h2>
        <p className="text-xl md:text-2xl mb-10 animate-fade-in-up">
          Craving something tasty? Find your favorite meal here.
        </p>
        <div className="flex justify-center items-center animate-fade-in-up delay-700">
          <input
            type="text"
            placeholder="Search for food..."
            className="w-full max-w-md p-4 rounded-l-lg shadow-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-red-400 hover:bg-red-500 text-blue-900 font-bold py-4 px-8 rounded-r-lg shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Search
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fadeInDown 1s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards 0.5s; }
        .delay-700 { animation-delay: 0.7s; } /* Custom delay for search bar */
      `}</style>
    </section>
  );
};

// Define image URLs for categories
const categoryImages = {
  'All': 'https://placehold.co/100x100/F0F0F0/333333?text=All',
  'Pizza': 'https://placehold.co/100x100/FEE2E2/DC2626?text=Pizza',
  'Burger': 'https://placehold.co/100x100/DBEAFE/2563EB?text=Burger',
  'Salad': 'https://placehold.co/100x100/D1FAE5/047857?text=Salad',
  'Sushi': 'https://placehold.co/100x100/FFEDD5/D97706?text=Sushi',
  'Pasta': 'https://placehold.co/100x100/F3E8FF/7C3AED?text=Pasta',
  'Appetizers': 'https://placehold.co/100x100/FEE2F2/EF4444?text=Apps',
  'Desserts': 'https://placehold.co/100x100/FCE7F3/EC4899?text=Desserts',
  'Drinks': 'https://placehold.co/100x100/ECFDF5/10B981?text=Drinks',
};

// Category Card Component
const CategoryCard = ({ category, setSelectedCategory, isActive }) => {
  // Define a set of appealing colors for categories
  const categoryColors = {
    'Pizza': 'bg-pink-300 hover:bg-pink-400',
    'Burger': 'bg-teal-300 hover:bg-teal-400',
    'Salad': 'bg-lime-300 hover:bg-lime-400',
    'Sushi': 'bg-purple-300 hover:bg-purple-400',
    'Pasta': 'bg-orange-300 hover:bg-orange-400',
    'Appetizers': 'bg-rose-300 hover:bg-rose-400',
    'Desserts': 'bg-indigo-300 hover:bg-indigo-400',
    'Drinks': 'bg-cyan-300 hover:bg-cyan-400',
    'All': 'bg-gray-300 hover:bg-gray-400', // Default for 'All'
  };

  const bgColorClass = categoryColors[category] || 'bg-gray-300 hover:bg-gray-400'; // Fallback color
  const imageUrl = categoryImages[category] || 'https://placehold.co/100x100/CCCCCC/333333?text=Category'; // Fallback image

  const handleClick = () => {
    setSelectedCategory(category);
    // Scroll to the menu section
    document.getElementById('menu-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleClick}
      className={`flex flex-col items-center justify-center p-4 rounded-xl shadow-lg text-gray-800 font-semibold text-lg
                  transition duration-300 ease-in-out transform hover:scale-105
                  ${bgColorClass}
                  ${isActive ? 'ring-4 ring-red-300 ring-offset-2 ring-offset-blue-50' : ''}
                  min-w-[120px] h-[120px] md:min-w-[150px] md:h-[150px]`}
    >
      <img
        src={imageUrl}
        alt={category}
        className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-full mb-2"
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/CCCCCC/333333?text=Img'; }}
      />
      <span>{category}</span>
    </button>
  );
};

// Categories Section Component
const CategoriesSection = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <section id="categories-section" className="container mx-auto px-6 py-12 bg-blue-50">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-800 mb-10">
        Explore Categories
      </h2>
      <div className="flex flex-wrap justify-center gap-6">
        {allCategories.map(category => (
          <CategoryCard
            key={category}
            category={category}
            setSelectedCategory={setSelectedCategory}
            isActive={selectedCategory === category}
          />
        ))}
      </div>
    </section>
  );
};

// FoodItem component
const FoodItem = ({ item }) => {
  const { addItemToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
      <img
        src={item.imageUrl}
        alt={item.name}
        className="w-full h-48 object-cover"
        onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/400x300/CCCCCC/333333?text=${item.name.replace(/\s/g, '+')}`; }}
      />
      <div className="p-6">
        <h3 className="text-gray-800 text-2xl font-semibold mb-2">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-red-600 text-xl font-bold">${item.price.toFixed(2)}</span>
          <button
            onClick={() => addItemToCart(item)}
            className="bg-red-400 hover:bg-red-500 text-blue-900 font-medium py-3 px-5 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

// FoodList component (now serving as the Menu Section)
const FoodList = ({ searchTerm, selectedCategory }) => {
  // Filter food items based on search term and selected category
  const filteredFoodItems = foodItemsData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="menu-section" className="container mx-auto px-6 py-12 bg-blue-50">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-800 mb-10">
        Our Delicious Menu
      </h2>

      {filteredFoodItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFoodItems.map((item) => (
            <FoodItem key={item.id} item={item} />
          ))
        }
        </div>
      ) : (
        <p className="col-span-full text-center text-gray-600 text-xl">No food items found matching your criteria.</p>
      )}
    </section>
  );
};

// Cart component (Modal)
const Cart = () => {
  const { cartItems, totalAmount, setIsCartOpen, isCartOpen, setIsCheckoutModalOpen, increaseItemQuantity, decreaseItemQuantity, deleteItemFromCart } = useContext(CartContext);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 relative">
        <button
          onClick={() => setIsCartOpen(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold"
        >
          &times;
        </button>
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Your Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">Your cart is empty. Start adding some delicious food!</p>
        ) : (
          <>
            <ul className="max-h-80 overflow-y-auto mb-6 pr-2">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between items-center border-b border-gray-200 py-3 last:border-b-0"
                >
                  <div>
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center">
                    <button
                      onClick={() => decreaseItemQuantity(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-blue-900 w-8 h-8 flex items-center justify-center rounded-full text-lg font-bold transition duration-300 mr-2 transform hover:scale-110"
                    >
                      &minus;
                    </button>
                    <span className="font-bold text-gray-700 mr-2">{item.quantity}</span>
                    <button
                      onClick={() => increaseItemQuantity(item.id)}
                      className="bg-green-500 hover:bg-green-600 text-blue-900 w-8 h-8 flex items-center justify-center rounded-full text-lg font-bold transition duration-300 mr-4 transform hover:scale-110"
                    >
                      &#43;
                    </button>
                    <span className="font-bold text-gray-700">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => deleteItemFromCart(item.id)}
                      className="bg-gray-300 hover:bg-gray-400 text-red-700 w-8 h-8 flex items-center justify-center rounded-full text-lg font-bold ml-4 transition duration-300 transform hover:scale-110"
                      title="Remove item"
                    >
                      &times;
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex justify-between items-center border-t-2 border-gray-300 pt-4 mt-4">
              <span className="text-2xl font-bold text-gray-800">Total:</span>
              <span className="text-2xl font-bold text-red-600">${totalAmount.toFixed(2)}</span>
            </div>
            <div className="mt-8 flex justify-end">
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutModalOpen(true);
                }}
                className="bg-red-600 hover:bg-red-700 text-blue-900 font-bold py-3.5 px-7 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Checkout Modal component
const CheckoutModal = () => {
  const { isCheckoutModalOpen, setIsCheckoutModalOpen, clearCart, isPlacingOrder, setIsPlacingOrder } = useContext(CartContext);
  const [orderPlacedMessage, setOrderPlacedMessage] = useState('');

  useEffect(() => {
    if (isCheckoutModalOpen) {
      setIsPlacingOrder(true);
      setOrderPlacedMessage('Placing your order...');
      // Simulate API call delay
      const timer = setTimeout(() => {
        setIsPlacingOrder(false);
        setOrderPlacedMessage('Thank you for your order! Your food will be delivered shortly!');
        clearCart(); // Clear cart after successful order placement
      }, 2000); // 2 seconds delay

      return () => clearTimeout(timer); // Cleanup timeout
    }
  }, [isCheckoutModalOpen, clearCart, setIsPlacingOrder]);


  if (!isCheckoutModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 text-center relative">
        <button
          onClick={() => setIsCheckoutModalOpen(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold"
        >
          &times;
        </button>
        {isPlacingOrder ? (
          <>
            <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-red-600 mx-auto mb-6"></div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Processing Order...</h2>
            <p className="text-gray-600 text-lg mb-6">Please wait while we confirm your order.</p>
          </>
        ) : (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-20 w-20 text-green-500 mx-auto mb-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Order Placed!</h2>
            <p className="text-gray-600 text-lg mb-6">
              {orderPlacedMessage}
            </p>
            <button
              onClick={() => {
                setIsCheckoutModalOpen(false);
              }}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-7 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
            >
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
};

// Login Modal component
const LoginModal = () => {
  const { isLoginModalOpen, setIsLoginModalOpen } = useContext(CartContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real application, you would send these credentials to a backend for authentication.
    // For this demo, we'll just log them and close the modal.
    console.log('Attempting to log in with:', { email, password });
    // Simulate a successful login
    setIsLoginModalOpen(false);
    setEmail('');
    setPassword('');
    // You might want to show a success message or redirect the user here
  };

  if (!isLoginModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 relative">
        <button
          onClick={() => setIsLoginModalOpen(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold"
        >
          &times;
        </button>
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Login to Foodie Delight</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="shadow appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="your@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="shadow appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-blue-900 font-bold py-3.5 px-7 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 w-full"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Removed MarkdownContent component as it's no longer needed for separate pages

// Footer Component
const Footer = () => { // Removed setCurrentPage prop
  return (
    <footer id="footer-section" className="bg-blue-100 text-gray-900 py-10 mt-12 w-full"> {/* Added w-full */}
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Us Section */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-blue-400">Contact Us</h3>
          <p className="text-gray-700 mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0
005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +1 (123) 456-7890
          </p>
          <p className="text-gray-700 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 4v4a2 2 0 002 2h14a2 2 0 002-2v-4M3 8l7.89 5.26a2 2 0 002.22 0L21 8" />
            </svg>
            info@foodiedelight.com
          </p>
        </div>

        {/* Quick Links Section */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-blue-400">Quick Links</h3>
          <ul>
            <li className="mb-2">
              <a href="#" className="text-gray-700 hover:text-blue-500 transition duration-300">Home</a>
            </li>
            <li className="mb-2">
              <a href="#menu-section" className="text-gray-700 hover:text-blue-500 transition duration-300">Menu</a>
            </li>
            <li className="mb-2">
              <a href="#" className="text-gray-700 hover:text-blue-500 transition duration-300">About Us</a>
            </li>
            <li className="mb-2">
              <a href="#" className="text-gray-700 hover:text-blue-500 transition duration-300">Privacy Policy</a>
            </li>
          </ul>
        </div>

        {/* Address Section */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-blue-400">Our Location</h3>
          <p className="text-gray-700 mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0L6.343 16.657m10.314-10.314L13.414 2.1a1.998 1.998 0 00-2.828 0L6.343 6.343m10.314 0a7.001 7.001 0 00-10.314 0m10.314 0H21M6.343 6.343H3m0 0v13.001a2 2 0 002 2h14a2 2 0 002-2V6.343a2 2 0 00-2-2h-1.001M12 15a3 3 0 100-6 3 3 0 000 6z" />
            </svg>
            123 Foodie Lane, Flavor Town, FT 98765
          </p>
          <p className="text-gray-700 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Mon - Fri: 9:00 AM - 10:00 PM
          </p>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-8 border-t border-gray-700 pt-6">
        &copy; {new Date().getFullYear()} Foodie Delight. All rights reserved.
      </div>
    </footer>
  );
};

// Main App component
function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  // Removed currentPage state and its associated useEffect logic

  return (
    <CartProvider>
      <div className="min-h-screen bg-blue-50 font-sans antialiased text-gray-900 pt-[96px] flex flex-col items-center w-full">
        <style>
          {`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
            body {
              font-family: 'Inter', sans-serif;
            }
            /* Removed styling for markdown content as it's no longer needed */
          `}
        </style>
        <Header /> {/* Removed setCurrentPage prop */}
        <main className="flex-grow w-full max-w-screen-2xl px-4">
          {/* Always render home page content */}
          <HeroSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <CategoriesSection selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
          <FoodList searchTerm={searchTerm} selectedCategory={selectedCategory} />
        </main>
        <Cart />
        <CheckoutModal />
        <LoginModal />
        <Footer /> {/* Removed setCurrentPage prop */}
      </div>
    </CartProvider>
  );
}

export default App;
