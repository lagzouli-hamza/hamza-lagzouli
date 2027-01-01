import { useEffect, useState } from "react";
import portrait from "../assets/images/hamza.webp";

const roles = ["Développeur full stack", "Java, Spring Boot et React"];

const Profile = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % roles.length),
      3500,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="profile">
      <img src={portrait} width={384} height={384} alt="Portrait de Hamza Lagzouli" />
      <div>
        <h1>Hamza Lagzouli</h1>
        <p className="roles">
          <span className="hidden">{roles[0]}</span>
          <span key={index} aria-hidden="true">
            {roles[index]}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Profile;
