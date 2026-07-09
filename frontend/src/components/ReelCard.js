import React ,{useState} from "react"
import { useParams} from "react-router-dom"
import Header from "./Header"
export default function ReelCard({reel}){
    const [isLiked ,setIsLiked]=useState(false);
    const toggleLike=()=>{
        setIsLiked(!isLiked);
    };
    return(
        <div className="reel">
            <video controls height="400">
                <source src={reel.videoUrl} type="video/mp4"/>
            </video>
            <div className="reel-info" 
            style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px"}}>
            <h3>{reel.title}</h3>
            <div onClick={toggleLike} style={{cursor:"pointer"}}>
                <i className={isLiked ? "fa-solid fa-heart" :"fa-regular fa-heart"}
                style={{color:isLiked ?"red":"black",fontSize:"24px"}}></i>
            </div>
            </div>
        </div>
    )
}