import React, { useState,useEffect } from "react";
import {useNavigate,useLocation} from "react-router-dom"
import SearchBar from "./SearchBar";
import "../App.css";

export default function Header({showBackButton=false ,showLogoutButton=true}){
    const [query,setQuery]=useState("");
    const [name,setName]=useState("");
    const navigate=useNavigate();

    const location=useLocation();
    const isReelsPage=location.pathname.startsWith("/reels");

    const handleSearch=(e)=>{
      e.preventDefault();
      if(query.trim()!==""){
        navigate(`/reels/${query.toLowerCase()}`);
      }
    }
    const handleLogout=()=>{
      const confirmLogout=window.confirm("Are you sure you want to logout?");
      if(confirmLogout){
      localStorage.removeItem("user");
      navigate("/");
      }
    }

  useEffect(()=>{
    const storedUser=localStorage.getItem("user");
    if(storedUser){
      const userObj=JSON.parse(storedUser);
      setName(userObj.name);
    }
  },[]);

    return(
      <>
  <div className="bigContainer">
    <div className="containerNav sticky-top">
      {/* 1. Flex container to hold Back button and Centered Content */}
      <div className="header-wrapper">
        
        {/* Back Button on the Left */}
        <div className="header-left">
          {showBackButton && (
            <button 
              className="back-home-btn" 
              onClick={() => navigate("/home")}
            >
              <i className="fa-solid fa-chevron-left"></i> Back Home
            </button>
          )}
         <div className="user-profile" 
         onClick={handleLogout}
         title="Click here to logout" style={{cursor:"pointer"}}>
          <div className="avtar-circle">
            {name ? name.charAt(0):"U"}
          </div>
          <span className="user-name">{name}</span>
         </div>
        </div>

        {/* Logo and Tagline Centered */}
        <div className="header-center">
          <div className="mt-1">
            <h1>
              <span style={{color: "#dd5a5a"}}>EDU</span>REELS 
              <i className="fa-solid fa-graduation-cap"></i>
            </h1>
          </div>
          <div className="mt-n1">
            <p >Learn Smart, Scroll Smart</p>
          </div>
        </div>

        <div className="header-right">
          {showLogoutButton &&(
          <button  onClick={handleLogout} className="logout-btn">Logout</button>
          )}
        </div>

        {/* Empty Right side to keep the logo perfectly centered */}
        <div className="header-right-spacer"></div>
      </div>
    </div>
  </div>

        <SearchBar/>
       
        </>
    )
}