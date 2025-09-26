import React from "react";
import FB from "../../assets/fi_5968764.png";
import Gmail from "../../assets/fi_6244710.png";
import Linkden from "../../assets/fi_145807.png";
import X from "../../assets/fi_5969020.png";
const Foot = () => {
  return (
    <div className="bg-black max-w-[1600px] h-full mx-auto">
      <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10 ">
        <nav>
          <h1>CS — Ticket System</h1>
          <p className="w-[350px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About Us</a>
          <a className="link link-hover">Our Mission</a>
          <a className="link link-hover">Contact Saled</a>
        </nav>
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Products & Services</a>
          <a className="link link-hover">Customer Stories</a>
          <a className="link link-hover">Download Apps</a>
        </nav>
        <nav>
          <h6 className="footer-title">Information</h6>
          <a className="link link-hover">Privacy Policy</a>
          <a className="link link-hover">Terms & Conditions</a>
          <a className="link link-hover">Join Us</a>
        </nav>
        <nav className="">
          <h6 className="footer-title">Social Links</h6>
          <a className="link link-hover flex space-x-2 mb-2.5">
            <img src={FB} alt="" /> <span> @CS — Ticket System</span>
          </a>
          <a className="link link-hover flex space-x-2 mb-2.5">
            <img src={Linkden} alt="" /> <span> @CS — Ticket System</span>
          </a>
          <a className="link link-hover flex space-x-2 mb-2.5">
            <img src={X} alt="" /> <span> @CS — Ticket System</span>
          </a>

          <a className="link link-hover flex space-x-2 mb-2.5">
            <img src={Gmail} alt="" /> <span>support@cst.com</span>
          </a>
        </nav>
      </footer>
      <span className="flex justify-self-center pb-5 text-white bg-black">
        © 2025 CS — Ticket System. All rights reserved.
      </span>
    </div>
  );
};

export default Foot;
