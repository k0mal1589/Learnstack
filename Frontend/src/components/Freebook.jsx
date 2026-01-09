import React, { useEffect, useState } from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import axios from "axios";
import Cards from "./Cards";

function Freebook() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/book");

        console.log("ALL BOOKS:", res.data);

        const freeBooks = res.data.filter(
          (item) => item.category?.toLowerCase() === "free"
        );

        console.log("FREE BOOKS:", freeBooks);
        setBook(freeBooks);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    getBook();
  }, []);

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
      <div className="mb-6">
        <h1 className="font-semibold text-xl pb-2">
          Free Offered Courses
        </h1>
        <p>
        Dive into our free courses! Learn coding, master CS concepts, and level up your skills—no cost, all fun!
        </p>
      </div>

      {book.length > 0 ? (
        <Slider {...settings}>
          {book.map((item) => (
            <div key={item._id}>
              <Cards item={item} />
            </div>
          ))}
        </Slider>
      ) : (
        <p className="text-center text-gray-500">
          No free books available
        </p>
      )}
    </div>
  );
}

export default Freebook;
