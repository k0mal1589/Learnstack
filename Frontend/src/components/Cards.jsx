import React from "react";

function Cards({ item }) {
  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className=" w-full h-100 object-contain card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
          <figure>
            <img src={item.image} alt="Shoes"   className="max-h-48 w-auto object-contain"/>
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {item.name}
              <button
        onClick={() => window.open(item.pdf, "_blank")}
        className="btn"
      >
        Open PDF
      </button>
              <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p>{item.title}</p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline">${item.price}</div>
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
