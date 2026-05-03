import './Policy.css';

import { useEffect, useState } from "react";

const Policy = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/images")
      .then(res => res.json())
      .then(data => setImages(data));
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