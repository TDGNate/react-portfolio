import React from "react";
import PartCanvas from "../components/PartCanvas";
import { Button } from "../components/ui";
import { useTitle } from "../hooks/useTitle";
import "../styles/closing.css";

export default function NotFound() {
  useTitle("Page not found");

  return (
    <section className="notfound">
      <div className="wrap notfound-grid">
        <div className="notfound-copy">
          <h1 className="display h1">This part doesn’t exist.</h1>
          <p className="lede">The address may be mistyped, or the page may have moved.</p>
          <div className="notfound-actions">
            <Button to="/" icon="right">
              Go home
            </Button>
            <Button to="/projects" variant="line">
              See projects
            </Button>
          </div>
        </div>
        <div className="notfound-art">
          <PartCanvas stage={3} label="A machined gear meshed with a pinion" />
        </div>
      </div>
    </section>
  );
}
