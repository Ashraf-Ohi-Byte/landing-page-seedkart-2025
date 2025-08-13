import React from "react";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal footer-center text-xl text-base-content p-4">
      <aside>
        <p className="text-white text-xl font-semibold">
          Copyright © {new Date().getFullYear()} - All right reserved Seedkart
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
