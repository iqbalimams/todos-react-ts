import { Link } from "react-router";
import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";

const HomePage = () => {
  return (
    <>
      <section>
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
      </section>

      <section>
        <h1>Welcome to my Todo List</h1>
        <Link to="/todos">
          <button className="counter">Let's Todo</button>
        </Link>
      </section>
    </>
  );
};

export default HomePage;
