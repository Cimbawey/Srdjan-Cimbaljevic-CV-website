import React, { useState } from "react";
import mailIcon from "../assets/Mail (1).png";
import phoneIcon from "../assets/Phone (1).png";
import locationIcon from "../assets/Location (1).png";
import linkedinIcon from "../assets/Linkdin (1).png";

export default function ContactMenu() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [copiedItem, setCopiedItem] = useState(null);

  const handleCopy = (text, itemType) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(itemType);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  return (
    <div className="contact-menu">
      
      <div className="contact-info-section">
        <div
          className={`contact-info-item ${hoveredItem === "email" ? "hovered" : ""} ${copiedItem === "email" ? "active" : ""}`}
          onMouseEnter={() => setHoveredItem("email")}
          onMouseLeave={() => setHoveredItem(null)}
          onClick={() => handleCopy("srdjan.cim@gmail.com", "email")}
        >
          <img src={mailIcon} alt="Email" className="contact-icon" />
          <div className="contact-details">
            <h3>Email</h3>
            <p>{copiedItem === "email" ? "Copied!" : "srdjan.cim@gmail.com"}</p>
          </div>
        </div>

        <div
          className={`contact-info-item ${hoveredItem === "phone" ? "hovered" : ""} ${copiedItem === "phone" ? "active" : ""}`}
          onMouseEnter={() => setHoveredItem("phone")}
          onMouseLeave={() => setHoveredItem(null)}
          onClick={() => handleCopy("+381605109992", "phone")}
        >
          <img src={phoneIcon} alt="Phone" className="contact-icon" />
          <div className="contact-details">
            <h3>Phone</h3>
            <p>{copiedItem === "phone" ? "Copied!" : "+381605109992"}</p>
          </div>
        </div>

        <div
          className={`contact-info-item ${hoveredItem === "location" ? "hovered" : ""}`}
          onMouseEnter={() => setHoveredItem("location")}
          onMouseLeave={() => setHoveredItem(null)}
          onClick={() => window.open("https://www.google.rs/maps/place/Novi+Sad/@45.2713454,19.6935495,12z/data=!3m1!4b1!4m6!3m5!1s0x475b10613de93455:0xb6f7d683724fe28!8m2!3d45.2396085!4d19.8227056!16zL20vMHN3d24?hl=da&entry=ttu&g_ep=EgoyMDI2MDEyOC4wIKXMDSoKLDEwMDc5MjA2N0gBUAM%3D", "_blank")}
        >
          <img src={locationIcon} alt="Location" className="contact-icon" />
          <div className="contact-details">
            <h3>Location</h3>
            <p>Novi Sad, Serbia</p>
          </div>
        </div>

        <div
          className={`contact-info-item ${hoveredItem === "linkedin" ? "hovered" : ""}`}
          onMouseEnter={() => setHoveredItem("linkedin")}
          onMouseLeave={() => setHoveredItem(null)}
          onClick={() => window.open("https://www.linkedin.com/in/srdjan-cimbaljevic-a7b657279/?trk=opento_sprofile_details", "_blank")}
        >
          <img src={linkedinIcon} alt="LinkedIn" className="contact-icon" />
          <div className="contact-details">
            <h3>LinkedIn</h3>
            <p>Visit Profile</p>
          </div>
        </div>
      </div>
    </div>
  );
}
