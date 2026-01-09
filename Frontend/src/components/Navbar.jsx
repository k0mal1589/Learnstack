import React, { useEffect, useState } from "react";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../context/AuthProvider";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Navbar() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [authUser] = useAuth();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [sticky, setSticky] = useState(false);

  const navigate = useNavigate();
  const ADMIN_EMAIL = "swaraj.komal06@gmail.com";

  const element = document.documentElement;

  // fetch books
  useEffect(() => {
    axios.get("http://localhost:4001/book")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  // theme handling (FIXED)
  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      element.classList.remove("dark");
      document.body.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // sticky navbar
  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredBooks = books.filter(b =>
    b.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 max-w-screen-2xl container mx-auto md:px-20 px-4
      dark:bg-slate-800 dark:text-white ${sticky ? "shadow-md" : ""}`}
    >
      <div className="navbar">
        {/* LEFT */}
        <div className="navbar-start">
          <a  href="/"className="text-2xl font-bold cursor-pointer">LearnStack</a>
        </div>

        {/* CENTER */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><a href="/">Home</a></li>
            <li><a href="/course">Course</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/about">About</a></li>
            <li>{authUser?.email === "swaraj.komal06@gmail.com" && (
        <a href="/add-book">
          Add Book
        </a>
      )}</li>
          </ul>
        </div>
       
      

        {/* RIGHT */}
        
      
          {/* SEARCH */}
          <div className="relative hidden md:block">
            <div className="flex items-center border rounded-md px-3 dark:bg-slate-900">
              <input
                type="text"
                className="flex-1 py-2 outline-none bg-transparent"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              🔍
            </div>

            {search && (
              <div className="absolute top-full left-0 w-full bg-white dark:bg-slate-800 shadow-lg rounded-md mt-1 z-50">
                {filteredBooks.length ? (
                  filteredBooks.map(item => (
                    <div
                      key={item._id}
                      className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
                      onClick={() => {
                        navigate("/course", {
                          state: { searchText: item.name }
                        });
                        setSearch("");
                      }}
                    >
                      <h2 className="font-semibold">{item.name}</h2>
                      <p className="text-sm text-gray-500">{item.category}</p>
                    </div>
                  ))
                ) : (
                  <p className="p-3 text-center text-gray-500">No books found</p>
                )}
              </div>
            )}
          </div>

          {/* THEME TOGGLE (RESTORED ✅) */}
          <button
            className="btn btn-ghost"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? (
  // Moon icon
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M21.64 13a1 1 0 0 0-1.05-.14
      8.05 8.05 0 0 1-3.37.73
      8.15 8.15 0 0 1-8.14-8.14
      8.59 8.59 0 0 1 .25-2
      1 1 0 0 0-1.28-1.13
      10.14 10.14 0 1 0 13.59 13.59
      1 1 0 0 0 .14-1.05z" />
  </svg>
) : (
  // Sun icon
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M12 4V2m0 20v-2m8-8h2M2 12h2m15.36
      6.36 1.42 1.42M4.22
      4.22 5.64 5.64m0
      12.72-1.42 1.42M18.36
      5.64l1.42-1.42M12
      8a4 4 0 1 0 0 8
      4 4 0 0 0 0-8z" />
  </svg>
)}

          </button>

          {/* AUTH */}
          {authUser ? <Logout /> : (
            <>
              <button
                className="bg-black text-white px-3 py-2 rounded-md"
                onClick={() => document.getElementById("my_modal_3").showModal()}
              >
                Login
              </button>
              <Login />
            </>
          )}
        
      </div>
    </div>
  );
}

export default Navbar;
