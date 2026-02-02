// Sample product data
const products = [
  {
    id: 1,
    name: "Classic Chocolate Cake",
    category: "cakes",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    description: "Rich and moist chocolate cake with dark chocolate ganache",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    ingredients: ["Flour", "Cocoa", "Eggs", "Butter", "Sugar"]
  },
  {
    id: 2,
    name: "Strawberry Cheesecake",
    category: "cakes",
    price: 52.99,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc546?w=500&h=500&fit=crop",
    description: "Creamy cheesecake with fresh strawberry topping",
    rating: 4.9,
    reviews: 89,
    inStock: true,
    ingredients: ["Cream Cheese", "Graham Crackers", "Strawberries", "Sugar"]
  },
  {
    id: 3,
    name: "Red Velvet Cake",
    category: "cakes",
    price: 48.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    description: "Elegant red velvet cake with cream cheese frosting",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    ingredients: ["Flour", "Cocoa", "Buttermilk", "Cream Cheese"]
  },
  {
    id: 4,
    name: "Vanilla Cupcakes (Pack of 6)",
    category: "cupcakes",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    description: "Light and fluffy vanilla cupcakes with buttercream",
    rating: 4.6,
    reviews: 203,
    inStock: true,
    ingredients: ["Flour", "Vanilla", "Eggs", "Butter"]
  },
  {
    id: 5,
    name: "Croissants (Pack of 4)",
    category: "pastries",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1585518419513-fd5db8df8b69?w=500&h=500&fit=crop",
    description: "Buttery, flaky French croissants",
    rating: 4.9,
    reviews: 278,
    inStock: true,
    ingredients: ["Flour", "Butter", "Yeast", "Salt"]
  },
  {
    id: 6,
    name: "Chocolate Brownies (Pack of 8)",
    category: "pastries",
    price: 21.99,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&h=500&fit=crop",
    description: "Fudgy chocolate brownies with walnuts",
    rating: 4.8,
    reviews: 145,
    inStock: true,
    ingredients: ["Cocoa", "Flour", "Eggs", "Walnuts"]
  },
  {
    id: 7,
    name: "Lemon Pound Cake",
    category: "cakes",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    description: "Zesty lemon pound cake with glaze",
    rating: 4.7,
    reviews: 98,
    inStock: true,
    ingredients: ["Flour", "Lemon", "Eggs", "Butter", "Sugar"]
  },
  {
    id: 8,
    name: "Carrot Cake",
    category: "cakes",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    description: "Moist carrot cake with cream cheese frosting",
    rating: 4.8,
    reviews: 167,
    inStock: true,
    ingredients: ["Carrots", "Flour", "Cream Cheese", "Eggs"]
  },
  {
    id: 9,
    name: "Donut Box (Pack of 6)",
    category: "pastries",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1585518419513-fd5db8df8b69?w=500&h=500&fit=crop",
    description: "Glazed donuts with assorted toppings",
    rating: 4.7,
    reviews: 234,
    inStock: true,
    ingredients: ["Flour", "Sugar", "Yeast"]
  }
];

module.exports = products;
