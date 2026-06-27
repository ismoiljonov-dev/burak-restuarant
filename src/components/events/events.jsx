import "./events.css";

import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import image1 from "../../assets/Rectangle.png";

const products = [
  {
    id: 1,
    name: "Hot Discount Days",
    description: "Each Friday we deliver highest discoutns",
    image: image1,
  },
  {
    id: 2,
    name: "Grilled Chicken",
    description: "Protein rich meal",
    image:
      "https://images.unsplash.com/photo-1604908177522-0404f2f77f57",
  },
  {
    id: 3,
    name: "Pasta Deluxe",
    description: "Italian classic dish",
    image:
      "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642",
  },
  {
    id: 4,
    name: "Healthy Salad",
    description: "Green fresh salad bowl",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
  },
  {
    id: 5,
    name: "Steak Premium",
    description: "Juicy steak meal",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1",
  },
];

export default function Events() {
  const [currentIndex, setCurrentIndex] = useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === products.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setCurrentIndex((p) => (p === 0 ? products.length - 1 : p - 1));
  };

  const next = () => {
    setCurrentIndex((p) => (p === products.length - 1 ? 0 : p + 1));
  };

  return (
    <div className="carousel-wrapper">
      <Container maxWidth="lg">
        <h2 className="title">Events</h2>

        <div className="carousel-track">
          {products.map((item, index) => {
            const offset = index - currentIndex;

            return (
              <motion.div
                key={item.id}
                className="carousel-card"
                style={{
                  transform: `translateX(${offset * 340}px) scale(${
                    index === currentIndex ? 1.1 : 0.85
                  })`,
                  opacity: Math.abs(offset) > 2 ? 0 : 1,
                  zIndex: index === currentIndex ? 10 : 1,
                }}
                transition={{ duration: 0.5 }}
              >
                <Card className="card">
                  <img src={item.image} alt={item.name} className="card-img" />
                  <CardContent>
                    <Typography variant="h6">
                      {item.name}
                    </Typography>
                    <Typography variant="body2">
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* BUTTONS */}
        <div className="buttons">
          <button onClick={prev} className="nav-btn">
            <IoIosArrowBack />
          </button>

          <button onClick={next} className="nav-btn">
            <IoIosArrowForward />
          </button>
        </div>
      </Container>
    </div>
  );
}