import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Topic from "../components/Topic";
import ReelFeed from "../components/ReelFeed";

export default function Home(){
    const navigate =useNavigate();
    return(
        <>
        <Header/>
        <Topic/>
        
      </>
)
}