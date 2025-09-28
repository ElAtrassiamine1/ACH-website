import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#161413] border-t border-[#96563633] py-8 text-center text-[#b2aaa3] font-notoSans text-sm select-none">
      <div className="flex justify-center gap-6 mb-4">
        <a href="#privacy" className="hover:text-[#965636] transition-colors">
          Privacy Policy
        </a>
        <a href="#terms" className="hover:text-[#965636] transition-colors">
          Terms of Service
        </a>
        <a href="#contact" className="hover:text-[#965636] transition-colors">
          Contact Us
        </a>
      </div>
      <p>© 2025 African Coffee Hub. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
