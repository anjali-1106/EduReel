import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../style/ReelFeed.css";
import Header from "./Header";

export default function ReelFeed() {
  const { topic } = useParams();
  console.log("Topic",topic);
  const [reels, setReels] = useState([]);
 const navigate=useNavigate();
  useEffect(() => {
    //fetch(`http://127.0.0.1:5000/search?q=${topic}`)
    fetch(`http://localhost:5000/search?q=${topic}`)
      .then((res) => res.json())
      .then((data)=>{
        console.log("API Data",data);
        setReels(data.items);
      }).catch((err)=>console.log(err));
      //.then((data) =>setReels(data))
      //.catch((err) => console.log(err));
  }, [topic]);
   const [isLiked ,setIsLiked]=useState(false);
   const [likeCount,setLikeCount]=useState(Math.floor(Math.random()*50));

      const toggleLike=()=>{
        if(isLiked){
          setIsLiked(false);
          setLikeCount(prev=>prev-1);
        }else{
          setIsLiked(true);
          setLikeCount(prev=>prev+1);
        }
      };

  return (
   <>
   <Header showBackButton={true} showLogoutButton={false}/>
    <div className="reel-page">
      <h2 className="reel-title">{topic.toUpperCase()} Reels</h2>
      <div className="reel-container">
      {reels.map((reel) => (
        <div className="reel-card" key={reel.id.videoId}>
          <iframe
           // width="300"
           // height="500"
            src={`https://www.youtube.com/embed/${reel.id.videoId}?autoplay=0&mute=0`}
            //title="YouTube video"
            title={reel.snippet.title}
            frameBorder="0"
            allow="accelerometer;autoplay;clipboard-write; encrypted-media;
                   gyroscope;picture-in-picture"
            allowFullScreen
          > </iframe>
           <div className="reel-info" 
           style={{display:"flex",justifyContent:"flex-start",alignItems:"center",padding:"10px"}}>
           
            <div onClick={toggleLike} style={{cursor:"pointer"}} >
                <i className={isLiked ? "fa-solid fa-heart" :"fa-regular fa-heart"}
                style={{color:isLiked ?"red":"black",fontSize:"24px"}}></i>
            </div>
            </div>
          <p className="reel-caption">{reel.snippet.title}</p>
        </div>
      ))}
      </div>
      
    </div>
    </>
  );
}