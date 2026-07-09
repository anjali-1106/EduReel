import React, { useState } from "react";
import {useNavigate,useLocation} from "react-router-dom"

export default function SearchBar(){
     const [query,setQuery]=useState("");
        const navigate=useNavigate();
    
        const location=useLocation();
        const isReelsPage=location.pathname.startsWith("/home/reels");
    
        const handleSearch=(e)=>{
          e.preventDefault();
          if(query.trim()!==""){
            navigate(`/home/reels/${query.toLowerCase()}`);
          }
        }
        return(
            <>
            {!isReelsPage &&(
 <nav class="navbar bg-body-tertiary">
  <div class="container-fluid justify-content-center align-items-center">
    <form class="d-flex w-50 mt-3 " role="search">
      <input class="form-control me-2"
       type="search" 
       placeholder="Search" 
       aria-label="Search"
        value={query} onChange={(e)=>setQuery(e.target.value)}/>
      <button class="btn btn-outline-success" onClick={handleSearch} type="submit">Search</button>
    </form>
  </div>
</nav>
      )}   
        </>
        )
}