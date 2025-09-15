import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Margherita",
    ingredients: "Tomato, Mozzarella, Basil",
    price: 8.99,
    photoName: "/images/pizza-margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pepperoni",
    ingredients: "Tomato, Mozzarella, Pepperoni",
    price: 10.49,
    photoName: "/images/pizza-pepperoni.jpg",
    soldOut: false,
  },
  {
    name: "BBQ Chicken",
    ingredients: "BBQ Sauce, Chicken, Onion, Cheese",
    price: 11.99,
    photoName: "/images/pizza-bbq-chicken.jpg",
    soldOut: true,
  },
  {
    name: "Veggie Delight",
    ingredients: "Tomato, Mushroom, Onion, Bell Pepper, Olives",
    price: 9.49,
    photoName: "/images/pizza-veggie.jpg",
    soldOut: false,
  },
  {
    name: "Hawaiian",
    ingredients: "Tomato, Mozzarella, Ham, Pineapple",
    price: 10.99,
    photoName: "/images/pizza-hawaiian.jpg",
    soldOut: false,
  },
  {
    name: "Meat Lovers",
    ingredients: "Tomato, Mozzarella, Sausage, Ham, Bacon",
    price: 12.99,
    photoName: "/images/pizza-meatlovers.jpg",
    soldOut: true,
  },
];

function Header() {
  return (
    <header className="header">
      <h1>Fast React Pizza Co.</h1>
    </header>
  );
}
function Footer() {
  const hour = new Date().getHours();
  const openingHour = 12;
  const closingHour = 22;
  const isOpen = hour >= openingHour && hour <= closingHour;

  return (
    <footer className="footer">
      {isOpen ? (
        <div className="order">
          <p>Were currently open until {closingHour}:00</p>
          <button className="btn">Order</button>
        </div>
      ) : (
        <p>
          Were happy to welcome you between {openingHour}:00 and {closingHour}
          :00
        </p>
      )}
    </footer>
  );
}
function Menu() {
  const pizzas = pizzaData;
  const pizzaSize = pizzas.length;
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      {pizzaSize > 0 && (
        <ul className="pizzas">
          {pizzaData.map((pizza) => (
            <Pizza key={pizza} pizzaObject={pizza} />
          ))}
        </ul>
      )}
    </main>
  );
}
function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}
function Pizza(props) {
  return (
    <li className={`pizza ${props.pizzaObject.soldOut ? "sold-out" : ""}`}>
      <img src={props.pizzaObject.photoName} alt="Pizza Spinachi" />
      <div>
        <h3>{props.pizzaObject.name}</h3>
        <p>{props.pizzaObject.ingredients}</p>
        <span>{props.pizzaObject.soldOut ? "Sold Out" : props.pizzaObject.price}</span>
      </div>
    </li>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
