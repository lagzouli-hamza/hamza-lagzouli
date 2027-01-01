import { useEffect, useState } from "react";
import portrait from "../assets/images/hamza.webp";
import { prefersStill, star } from "../motion";
import Name from "./Name";

const roles = ["Développeur full stack", "Java, Spring Boot et React"];

const Profile = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersStill()) return;
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % roles.length),
      3500,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="profile">
      <div className="portrait">
        <svg viewBox="3 3 34 34" aria-hidden="true">
          <path d={star} />
        </svg>
        <img src={portrait} width={384} height={384} alt="Portrait de Hamza Lagzouli" />
      </div>
      <div>
        <Name />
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
