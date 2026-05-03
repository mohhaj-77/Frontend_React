import './Economic.css';


const Economic = ()=> {

return(


<div className="Economic">
 <div className="ticket">
    <h2>Event Ticket</h2>
    <p><strong>Name of writer:</strong> Mohammad HAJJAR</p>
    <p><strong>Event:</strong> Syria freedom 2025</p>
    <p><strong>Date:</strong> October 10, 2025</p>
    <p><strong>Time:</strong> 7:00 PM</p>
   <div class="note" >
    <p><strong>The note:</strong> Syria and world economic news</p>
    </div> 
    
    <div className="details">
      <p><strong>Venue:</strong> City Arena, Downtown</p>
    </div>

    <div className="qr">
      {/* Placeholder QR code */}
      <img src="#" alt="QR Code"/>

    </div>
  </div>

</div>
    


);
};




export default Economic;