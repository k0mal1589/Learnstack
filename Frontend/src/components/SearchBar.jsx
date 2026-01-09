// src/components/SearchBar.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

function SearchBar({ searchQuery }) {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:4001/book");
        setBooks(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchBooks();
  }, []);

  useEffect(() => {
    const results = books.filter((b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) // <-- use 'name' here
    );
    setFilteredBooks(results);
  }, [searchQuery, books]);

  if (!searchQuery) return null;

  return (
    <div className="absolute top-full left-0 w-full bg-white dark:bg-slate-800 shadow-lg rounded-md mt-1 max-h-64 overflow-y-auto z-50">
      {filteredBooks.length > 0 ? (
        filteredBooks.map((item) => (
          <div
            key={item._id}
            className="px-4 py-2 border-b hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <h2 className="font-semibold">{item.name}</h2>
            <p className="text-sm text-gray-500">{item.category}</p>
          </div>
        ))
      ) : (
        <p className="p-4 text-gray-500 text-center">No books found</p>
      )}
    </div>
  );
}

export default SearchBar;
