import './Policy.css';

import { useEffect, useState } from "react";

const Policy = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const apiBase = process.env.REACT_APP_API_BASE_URL || "";

    fetch(`${apiBase}/api/images`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        return res.json();
      })
      .then(data => setImages(Array.isArray(data) ? data : []))
      .catch(err => {
        console.error("Failed to load images:", err);
        setImages([]);
      });
  }, []);

return(

        <div className='policy'>
           <div className='middle_basic'>
                <h2>Last news</h2>

              <div className="thinking_images">
          {images.map((img, index) => (
            <img key={index} src={img} alt={`thinking-${index}`} />
          ))}
        </div>

           </div>

        <div className='left_thinking'>
              <h2>Thinking</h2>
           <p>its done by me I will create a user interfac a simple one then show it.</p>
           <p>I think for the sharaa will be the all Muslims and Araps real predesent.</p>

        </div>

        <div className='right_imp'>
              <h2>Important</h2>

             <p> writing an important nots with js.</p>


        </div>



        </div>



);



};
export default Policy;