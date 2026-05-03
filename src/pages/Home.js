import '@fortawesome/fontawesome-free/css/all.min.css';
import { faAward } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from "react";
import img101 from '../ff/repo_ana.webp';
import './Home.css';


const Home =()=>{
    const [date, setDate]=useState("");

let timer = setTimeout(() => {
    setDate("");
  }, 10000);
  
return(
<header>
    <div className='container'>
        <div className='row'>
          <div className="col-md-6 col-lg-6">
          <div className='roww'>
              <h5>rogether foraword to build best syria </h5>
              <h2>Free Syrians</h2>
              <button  ><a href='#'>Free questions </a></button>
                 </div>
            <div className="col-lg-6 col-md-6">
                <div className='box'>
                <img  src={img101} alt="Symbol" />

               <FontAwesomeIcon icon={faAward} />


                </div>
            
            </div>

        </div>



        </div>
<div className='Time'>
          <button onClick={()=> setDate(new Date().toLocaleString("ENG"))}>
           Date and Time live.</button>
           
        <p>{date}</p>

          </div>
    </div>





</header>

)

}

export default Home;