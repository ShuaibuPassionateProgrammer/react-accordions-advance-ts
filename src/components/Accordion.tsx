import React, { useState } from "react";
import "./style.css";

interface AccordionContent {
    title: string;
    content: string;
}

const Accordion = ({ title, content } : AccordionContent) => {
    const [isActive, setIsActive] = useState<boolean>(true);

    return (
        <section className="accordion-card" key={Math.random()}>
            <div className="header" onClick={() => setIsActive(!isActive)}>
                <div>{title}</div>
                <p className="icon">{isActive ? "-" : "+"}</p>
            </div>

            <div className="content">
                {isActive && <p className="card-info">{content}</p>}
            </div>
        </section>
    );
};

export default Accordion;