import "./E2_Tickets.css";
import PhotoCarousel from "./PhotoCarousel";

export default function E2_Tickets() {
  return (
    <div className="All">
      <PhotoCarousel />

      <div className="Sub_pl">
        <img src="https://media.istockphoto.com/id/2195720515/photo/burj-islam-beach-latakia.jpg?s=612x612&w=0&k=20&c=D5d6pooYcT26wV3UX-E2SIe4rBxpEGLRLpf2nrENUsc=" className="cover_img" alt="cover"/>

        <div className="blur">
          <h2>Subscription part</h2>
          <h3>About me</h3>
          <p>I am a Software Engineer specialized in Artificial Intelligence (AI) with strong expertise in Java and a passion for ethical technology and human-centered innovation.

Throughout my journey, I have focused on creating solutions that combine technical excellence with meaningful impact, helping organizations grow while staying true to human values.

My interests in economics, psychology, and philosophy enrich my understanding of complex systems and human behavior, guiding thoughtful decisions and innovative approaches.

I actively contribute in collaborative, innovative environments, always seeking to learn, grow, and create meaningful impact. I welcome opportunities to partner with forward-thinking teams to deliver tangible results and drive positive change.</p>
        </div>
      </div>
    </div>
  );
}
