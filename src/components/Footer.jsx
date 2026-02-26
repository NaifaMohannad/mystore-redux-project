import React from 'react';

const Footer = () => {
  const handleFooterClick = () => {
    console.log("Footer clicked");
  };

  return (
    <footer className="footer-custom text-center py-4 mt-5" onClick={handleFooterClick}>
      <p>
        &copy; {new Date().getFullYear()} MyStore. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;