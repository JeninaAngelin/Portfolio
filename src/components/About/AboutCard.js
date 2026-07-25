import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p>
            Hello World! This is <span className="purple"> Jenina Angelin </span>
            from <span className="purple">Chennai, India.</span>
            <br />
            I'm pursuing final year in <span className="purple">BTech in Artificial Intelligence and Data Science</span> <br/>at St. Joseph’s College of Engineering affiliated to
            <br />
            Anna University, Chennai, India. <br/>Currently, Data Engineer Intern at zeb performing ETL and Warehousing.
            <br /><br/>
            <span className="purple">Coding</span> and <span className="purple">Learning</span> are key activities in my routine.<br/> Other than these, I do
		
		<span className="purple"> Technical Writing, Research</span> and <br/><span className="purple">Building Projects</span>
          </p>
          <br/>
          <p style={{ color: "rgb(155 126 172)" }}>
            "Everyday Goal: Become a better me!"
          </p>
          <footer className="blockquote-footer">Jenina Angelin</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;

