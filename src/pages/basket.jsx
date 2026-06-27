import { useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/header/navbar";

import Footer from "../components/footer/footer";

import { useCart } from "../context/CartContext";

import { useAuth } from "../context/AuthContext";

import "./basket.css";



const DELIVERY_COST = 5;

const TABS = ["paused", "process", "finished"];



const Basket = () => {

  const navigate = useNavigate();

  const { cart, totalPrice, removeFromCart, clearCart } = useCart();

  const { user, isLoggedIn } = useAuth();

  const [activeTab, setActiveTab] = useState("paused");

  const [processOrders, setProcessOrders] = useState([]);

  const [finishedOrders, setFinishedOrders] = useState([]);



  const productTotal = totalPrice;

  const grandTotal = productTotal + (cart.length > 0 ? DELIVERY_COST : 0);



  const buildOrderFromCart = () => ({

    id: Date.now(),

    items: [...cart],

    productTotal,

    delivery: DELIVERY_COST,

    total: grandTotal,

    date: new Date().toLocaleString("en-GB", {

      day: "2-digit",

      month: "2-digit",

      year: "2-digit",

      hour: "2-digit",

      minute: "2-digit",

    }),

  });



  const handlePayment = () => {

    if (cart.length === 0) return;

    const order = buildOrderFromCart();

    setProcessOrders((prev) => [order, ...prev]);

    clearCart();

    setActiveTab("process");

  };



  const handleCancel = (id) => {

    removeFromCart(id);

  };



  const handleVerify = (orderId) => {

    const order = processOrders.find((o) => o.id === orderId);

    if (!order) return;

    setProcessOrders((prev) => prev.filter((o) => o.id !== orderId));

    setFinishedOrders((prev) => [order, ...prev]);

    setActiveTab("finished");

  };



  const renderOrderCard = (order, type) => (

    <div key={order.id} className="order-card animate-fade-in-up hover-lift">

      <div className="order-items">

        {order.items.map((item) => (

          <div key={item.id} className="order-line">

            <img src={item.image} alt={item.name} className="order-thumb" />

            <div className="order-line-info">

              <span className="order-name">{item.name}</span>

              <span className="order-calc">

                ${item.price} x {item.quantity} = $

                {item.price * item.quantity}

              </span>

            </div>

          </div>

        ))}

      </div>



      <div className="order-footer">

        <p className="order-summary">

          Product price ${order.productTotal} + Delivery cost $

          {order.delivery} = Total ${order.total}

        </p>



        {type === "paused" && (

          <div className="order-actions">

            <button

              type="button"

              className="btn-cancel"

              onClick={() => order.items.forEach((i) => handleCancel(i.id))}

            >

              CANCEL

            </button>

            <button type="button" className="btn-payment" onClick={handlePayment}>

              PAYMENT

            </button>

          </div>

        )}



        {type === "process" && (

          <div className="order-actions process">

            <span className="order-date">{order.date}</span>

            <button

              type="button"

              className="btn-verify"

              onClick={() => handleVerify(order.id)}

            >

              VERIFY TO FULFIL

            </button>

          </div>

        )}



        {type === "finished" && (

          <span className="order-date">{order.date}</span>

        )}

      </div>

    </div>

  );



  const pausedContent =

    cart.length > 0 ? (

      renderOrderCard(

        {

          id: "cart",

          items: cart,

          productTotal,

          delivery: DELIVERY_COST,

          total: grandTotal,

        },

        "paused"

      )

    ) : (

      <div className="basket-empty animate-fade-in">

        <p>Savatda buyurtma yo&apos;q</p>

        <button type="button" onClick={() => navigate("/products")}>

          Mahsulotlarga o&apos;tish

        </button>

      </div>

    );



  return (

    <div className="basket-page">

      <Navbar />



      <div className="basket-layout animate-fade-in-up">

        <div className="basket-main">

          <div className="order-tabs">

            {TABS.map((tab) => (

              <button

                key={tab}

                type="button"

                className={activeTab === tab ? "active" : ""}

                onClick={() => setActiveTab(tab)}

              >

                {tab === "paused" && "Paused Order"}

                {tab === "process" && "Process Order"}

                {tab === "finished" && "Finished Orders"}

              </button>

            ))}

          </div>



          <div className="order-list">

            {activeTab === "paused" && pausedContent}

            {activeTab === "process" &&

              (processOrders.length > 0

                ? processOrders.map((o) => renderOrderCard(o, "process"))

                : (

                  <div className="basket-empty">

                    <p>Jarayondagi buyurtma yo&apos;q</p>

                  </div>

                ))}

            {activeTab === "finished" &&

              (finishedOrders.length > 0

                ? finishedOrders.map((o) => renderOrderCard(o, "finished"))

                : (

                  <div className="basket-empty">

                    <p>Tugallangan buyurtma yo&apos;q</p>

                  </div>

                ))}

          </div>

        </div>



        <aside className="basket-sidebar">

          <div className="profile-card animate-scale-in stagger-1">

            <div className="profile-avatar">

              {user?.avatar ? (

                <img src={user.avatar} alt={user.name} />

              ) : (

                <span />

              )}

            </div>

            <h3>{isLoggedIn ? user?.name : "Guest"}</h3>

            <p className="user-role">USER</p>

            <div className="profile-divider" />

            <p className="profile-location">

              📍 {isLoggedIn ? user?.location : "Please log in"}

            </p>

          </div>



          <div className="payment-card animate-scale-in stagger-2">

            <input

              type="text"

              readOnly

              value="Card number : 5243 4090 2002 7495"

            />

            <div className="payment-row">

              <input type="text" readOnly value="07 / 24" />

              <input type="text" readOnly value="CVV : 010" />

            </div>

            <input

              type="text"

              readOnly

              value={

                isLoggedIn

                  ? `${user?.name || "Justin"} Robertson`

                  : "Justin Robertson"

              }

            />

            <div className="payment-brands">

              <span>WU</span>

              <span>MC</span>

              <span>PP</span>

              <span>VISA</span>

            </div>

          </div>

        </aside>

      </div>



      <Footer />

    </div>

  );

};



export default Basket;

