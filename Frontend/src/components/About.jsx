import React from "react";
import seminar from "../assets/Seminar-pana.svg";
import coding from "../assets/Learning-cuate.svg";
import { Link } from "react-router-dom";
import exam from "../assets/Exams-bro.svg";

function About() {
  return (
    
    <div className="max-w-screen-xl mx-auto px-6 py-16 space-y-20">
    
        {/* if there is a button in form, it will close the modal */}
                    <Link
                      to="/"
                      className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                      onClick={() => document.getElementById("my_modal_3").close()}
                    >
                      ✕
                    </Link>
                     {/* 🔷 LearnStack Logo */}
    
          
          
     

      {/* ===== HERO SECTION ===== */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">
            About <span className="text-primary">CodeLibrary</span>
          </h1>
          <p className="text-gray-600 mb-2">
            Learning CS should be simple, not a wild goose chase.
          </p>
          <p className="text-gray-600">
            We built this platform to gather the best free computer science books in one place — clean, organized, and accessible.
          </p>
        </div>
        <img
          src={coding}
          alt="Coding Workshop"
          className="w-full max-w-lg mx-auto"
        />
      </div>

      {/* ===== WHY WE EXIST (Exams) ===== */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <img
            src={exam}
            alt="Exam Struggles Illustration"
            className="w-full object-contain"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl font-semibold mb-3">Why We Built This</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Tired of hopping from site to site for free PDFs</li>
            <li>Broke links & scattered resources wasted time</li>
            <li>Students deserve a <strong>simple, single home</strong> for CS books</li>
          </ul>
        </div>
      </div>

      {/* ===== FEATURES / BENEFITS ===== */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <img
          src={seminar}
          alt="Group Learning Illustration"
          className="w-full max-w-md mx-auto"
        />
        <div>
          <h2 className="text-3xl font-semibold mb-3">What Makes Us Different</h2>
          <p className="text-gray-600 mb-2">
            We aren’t just another book site — this was built with learners in mind.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li><strong>CS‑Focused</strong> — only core subjects you need</li>
            <li><strong>Free Forever</strong> — no paywalls or subscriptions</li>
            <li><strong>Fast Access</strong> — click and read instantly</li>
          </ul>
        </div>
      </div>

      {/* ===== ATTRIBUTION ===== */}
      <p className="text-xs text-gray-400 text-center mt-12">
        Illustrations by{" "}
        <a
          href="https://storyset.com/illustration/coding-workshop/rafiki"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Storyset
        </a>,{" "}
        <a
          href="https://storyset.com/illustration/seminar/pana"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Storyset
        </a>, and{" "}
        <a
          href="https://storyset.com/illustration/exams/bro"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Storyset
        </a>{" "}
        (Freepik)
      </p>

    </div>
  );
}

export default About;
