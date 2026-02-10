import React from "react";
import PropTypes from "prop-types";
import avatarImage from "../assets/Avatar.png";
import armoredAvatarImage from "../assets/Armored-Avatar-Srki.png";
import "../styles/avatar.css";

const Avatar = ({ page }) => {
  const avatarClass = `avatar ${page}`;
  const spanClass = `shadow-overlay-${page}`;

  const imageSrc = page === "skills" ? armoredAvatarImage : avatarImage;

  return (
    <>
      <span className={spanClass}></span>
      <img src={imageSrc} className={avatarClass} alt="avatar" />
    </>
  );
};

Avatar.propTypes = {
  page: PropTypes.string.isRequired,
};

export default Avatar;
