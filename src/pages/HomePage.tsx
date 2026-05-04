import { Link } from "react-router";

const HomePage = () => {
  return (
    <div style={{ textAlign: "center", paddingTop: "4rem" }}>
      <h1>Welcome to my Todo List</h1>
      <Link to="/todos">
        <button className="btn-primary">Let's Todo</button>
      </Link>
    </div>
  );
};

export default HomePage;
