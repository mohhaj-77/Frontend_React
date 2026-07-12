import './Policy.css';

import { useEffect, useState } from "react";

const Policy = () => {
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("http://localhost:3000/api/images", { signal: controller.signal })
      .then(res => {
        if (!res.ok) {
          throw new Error(`Failed to load images (HTTP ${res.status})`);
        }
        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data)) {
          throw new Error("Unexpected response format: expected an array of images");
        }
        setImages(data);
        setError(null);
      })
      .catch(err => {
        if (err.name === "AbortError") {
          return;
        }
        console.error("Failed to fetch images:", err);
        setError(err.message);
      });

    return () => controller.abort();
  }, []);

return(

        <div className='policy'>
           <div className='middle_basic'>
                <h2>Last news</h2>

              <div className="thinking_images">
          {error && <p className="policy_error" role="alert">{error}</p>}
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