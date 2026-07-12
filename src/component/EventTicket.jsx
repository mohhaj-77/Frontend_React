import { EVENT_TICKET } from "../data/ticketData";

const EventTicket = ({ ticket = EVENT_TICKET, showQr = true }) => {
  return (
    <div className="ticket">
      <h2>{ticket.title}</h2>
      <p><strong>Name of writer:</strong> {ticket.writer}</p>
      <p><strong>Event:</strong> {ticket.event}</p>
      <p><strong>Date:</strong> {ticket.date}</p>
      <p><strong>Time:</strong> {ticket.time}</p>

      <div className="note">
        <p><strong>The note:</strong> {ticket.note}</p>
      </div>

      <div className="details">
        <p><strong>Venue:</strong> {ticket.venue}</p>
      </div>

      {showQr && (
        <div className="qr">
          <img src={ticket.qrSrc} alt="QR Code" />
        </div>
      )}
    </div>
  );
};

export default EventTicket;
