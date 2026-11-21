import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero container">
      <h1>Vlog IT</h1>
      <p className="hero-subtitle">
        Contest for the best IT vlogger. Share your random sidequests, daily stories, and vote for the best vlogs.
      </p>

      <div className="hero-actions">
        <Link to="/vlogs" className="btn btn-primary">
          Explore Vlogs
        </Link>
        <Link to="/register" className="btn btn-outline">
          Join the Contest
        </Link>
      </div>
    </section>
  );
}