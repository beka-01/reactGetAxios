import React, { useState } from "react";
import "../TodoList/TodoList.css";
import axios from "axios";
import Loader from "../Loader/Loader";

const TodoList = () => {
  const [titles, setTitles] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  // const [deletId, setDeletID] = useState([]);
  const getTitles = async () => {
    setIsLoad(true);
    const result = await axios.get("https://dummyjson.com/products");
    setTitles(result.data.products);
    setIsLoad(false);
    const randomStatus = result.data.products.map((ran) => ({
    ...ran,
    status: Math.random() < 0.5,
  }));
  setTitles(randomStatus)
  };
  const deletePost = (id) => {
    setTitles(titles.filter((post) => post.id !== id));
    
    
  };
  
  

  console.log(titles);

  return (
    <div>
      <button className="btnOpen" onClick={getTitles}>
        click
      </button>
      {isLoad && <Loader />}
      <div className="cont">
        {titles.map((can) => {
          return (
            <div key={can.id} className="main">
              <div className="block">
                <h4>{can.brand}</h4>
                <p>{can.description}</p>
                <p>{can.shippingInformation}</p>
                <p>{can.price}$</p>
                <p>status:{String(can.status)}</p>

                <button
                  className="btnDelet"
                  onClick={() => {
                    deletePost(can.id);
                  }}
                >
                  Delet
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TodoList;
