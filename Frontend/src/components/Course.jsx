import React, { useEffect, useState } from "react";
import Cards from "./Cards";
import axios from "axios";
import { useLocation } from "react-router-dom";

function Course() {
  const [books, setBooks] = useState([]);
  const location = useLocation();

  const searchText = location.state?.searchText || "";

  useEffect(() => {
    axios.get("http://localhost:4001/book")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  // move searched book to top
  const sortedBooks = searchText
    ? [
        ...books.filter(b =>
          b.name?.toLowerCase().includes(searchText.toLowerCase())
        ),
        ...books.filter(b =>
          !b.name?.toLowerCase().includes(searchText.toLowerCase())
        )
      ]
    : books;

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-28">
      {searchText && (
        <h2 className="text-xl mb-6">
          Search result for: <span className="text-pink-500">{searchText}</span>
        </h2>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sortedBooks.map(item => (
          <Cards key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Course;
