import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faYoutube,
  faFacebook,
  faTwitter,
  faInstagram,
  faSnapchatGhost,
  faWhatsapp
} from "@fortawesome/free-brands-svg-icons";

export default function SocialFlow() {

  const containerStyle = {
    textAlign: "center",
    marginTop: "20px",
  };

  const iconWrapper = {
    margin: "0 10px",
    textDecoration: "none",
    transition: "transform 0.2s ease",
    display: "inline-block"
  };

  const colors = {
    youtube: { color: "#FF0000" },
    facebook: { color: "#1877F2" },
    instagram: { color: "#E4405F" },
    twitter: { color: "#1DA1F2" },
    snapchat: { color: "#FFFC00" },
    whatsapp: { color: "#25D366" }
  };

  const hoverStyle = {
    transform: "scale(1.2)",
    cursor: "pointer"
  };

  const [hovered, setHovered] = React.useState(null);

  return (
    <div style={containerStyle}>
      {/* YOUTUBE */}
      <a
        href="https://www.youtube.com"
        style={{ ...iconWrapper, ...(hovered === "yt" ? hoverStyle : {}) }}
        onMouseEnter={() => setHovered("yt")}
        onMouseLeave={() => setHovered(null)}
      >
        <FontAwesomeIcon icon={faYoutube} size="2x" style={colors.youtube} />
      </a>

      {/* FACEBOOK */}
      <a
        href="https://www.facebook.com"
        style={{ ...iconWrapper, ...(hovered === "fb" ? hoverStyle : {}) }}
        onMouseEnter={() => setHovered("fb")}
        onMouseLeave={() => setHovered(null)}
      >
        <FontAwesomeIcon icon={faFacebook} size="2x" style={colors.facebook} />
      </a>

      {/* INSTAGRAM */}
      <a
        href="https://www.instagram.com"
        style={{ ...iconWrapper, ...(hovered === "ig" ? hoverStyle : {}) }}
        onMouseEnter={() => setHovered("ig")}
        onMouseLeave={() => setHovered(null)}
      >
        <FontAwesomeIcon icon={faInstagram} size="2x" style={colors.instagram} />
      </a>

      {/* TWITTER */}
      <a
        href="https://www.twitter.com"
        style={{ ...iconWrapper, ...(hovered === "tw" ? hoverStyle : {}) }}
        onMouseEnter={() => setHovered("tw")}
        onMouseLeave={() => setHovered(null)}
      >
        <FontAwesomeIcon icon={faTwitter} size="2x" style={colors.twitter} />
      </a>

      {/* SNAPCHAT */}
      <a
        href="https://www.snapchat.com"
        style={{ ...iconWrapper, ...(hovered === "sc" ? hoverStyle : {}) }}
        onMouseEnter={() => setHovered("sc")}
        onMouseLeave={() => setHovered(null)}
      >
        <FontAwesomeIcon icon={faSnapchatGhost} size="2x" style={colors.snapchat} />
      </a>

      {/* WHATSAPP */}
      <a
        href="https://www.whatsapp.com"
        style={{ ...iconWrapper, ...(hovered === "wa" ? hoverStyle : {}) }}
        onMouseEnter={() => setHovered("wa")}
        onMouseLeave={() => setHovered(null)}
      >
        <FontAwesomeIcon icon={faWhatsapp} size="2x" style={colors.whatsapp} />
      </a>
    </div>
  );
}
