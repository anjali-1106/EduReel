import { useParams } from "react-router-dom";
import Header from "../components/Header";
import ReelFeed from "../components/ReelFeed";
import shorts from "../data/shorts";

export default function Reels(){
    const {topic}=useParams();
   const videoList=shorts[topic]||[];
   if(videoList.length===0){
    return<h2 style={{textAlign:"center"}}>No reels for this topic</h2>;
   }
   return(
        <>
        <Header/>
        <h2 style={{padding:"15px"}}>Showing Reels for:{topic.toUpperCase()}</h2>
       
        { videoList.map((id)=>(
        <iframe   key={id}
         src={`https://www.youtube.com/embed/${id}`} 
    title="Youtube Search"style={{width:"100%",height:"90vh"}}
       
        allowFullScreen></iframe>
        ))}
        </>
    )

}