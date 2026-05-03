import "./Economic.css";

const Economic = () => {

    const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    cardRef.current.style.transform = "rotateX(0) rotateY(0)";
  };


  return (
    <div   ref={cardRef} className="card" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} >
    <div className="economic-container" >
      <div className="ticket">
        <h2>Event Ticket</h2>
        <p><strong>Name of writer:</strong> Mohammad HAJJAR</p>
        <p><strong>Event:</strong> Syria freedom 2025</p>
        <p><strong>Date:</strong> October 10, 2025</p>
        <p><strong>Time:</strong> 7:00 PM</p>

        <div className="note">
          <p><strong>The note:</strong> Syria and world economic news</p>
        </div>

        <div className="details">
          <p><strong>Venue:</strong> City Arena, Downtown</p>
        </div>

        <div className="qr">
          {/* Placeholder QR code */}
          <img
            src="https://t4.ftcdn.net/jpg/11/36/33/79/360_F_1136337946_c5gr8LMbgzdkl80hVpy8xRXYYQBTlp5x.jpg"
            alt="QR Code"
          />
        </div>
      </div>
    </div>
    </div>
  );
};

export default Economic;
