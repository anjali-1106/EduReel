/*import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import "../style/topic.css"

export default function Topics(){
    const navigate =useNavigate();
    const topics=[
        {name:"C",icon:<i class="fa-solid fa-asterisk"></i>}
        ,{name:"Java",icon:<i class="fa-brands fa-java"></i>}
        ,{name:"Python",icon:<i class="fa-brands fa-python"></i>},
            {name:"DSA",icon:<i class="fa-solid fa-diagram-project"></i>},
        {name:"React",icon:<i class="fa-brands fa-react"></i>}
        ,{name:"javascript",icon:<i class="fa-brands fa-js"></i>}
    ];
    return(
        <div className="topic-container">
            {topics.map((topic)=>(
              <div key={topic} className="topic-box"
              onClick={()=>navigate(`reels/${topic.name.toLowerCase()}`)}
             
             >
                <div className="topic-text">{topic.name}</div>
                <div className="topic-iocn">
                {topic.icon}</div>

                </div>
            ))}
        </div>
    )
}*/

import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import "../style/topic.css";

export default function Topics() {
  const navigate = useNavigate();

  const topics = [
    { name: "C", icon: <i className="fa-solid fa-asterisk"></i> },
    { name: "Java", icon: <i className="fa-brands fa-java"></i> },
    { name: "Python", icon: <i className="fa-brands fa-python"></i> },
    { name: "DSA", icon: <i className="fa-solid fa-diagram-project"></i> },
    { name: "React", icon: <i className="fa-brands fa-react"></i> },
    { name: "javascript", icon: <i className="fa-brands fa-js"></i> }
  ];

  return (
    <div className="topic-container">
      {topics.map((topic) => (
        <div
          key={topic.name}
          className="topic-box"
          onClick={() => navigate(`/home/reels/${topic.name.toLowerCase()}`)}
        >
          <div className="topic-text">{topic.name}</div>
          <div className="topic-icon">{topic.icon}</div>
        </div>
      ))}
    </div>
  );
}