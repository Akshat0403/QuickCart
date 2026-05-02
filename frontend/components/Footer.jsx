import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Footer = () => {
  return (
    <footer>
      <div className="flex flex-col md:flex-row items-start justify-center px-6 md:px-16 lg:px-32 gap-10 py-14 border-b border-gray-500/30 text-gray-500">
        <div className="w-4/5">
          <Image className="w-28 md:w-32" src={assets.logo} alt="logo" />
          <p className="mt-6 text-sm">
            Quick Cart is a dynamic and user-friendly e-commerce website
            designed to simplify online shopping for customers and streamline
            product management for vendors. The platform aims to provide a
            seamless and efficient shopping experience where users can browse,
            add items to their cart, and complete purchases quickly and
            securely. Built with modern web technologies, Quick Cart features an
            intuitive interface, responsive design, and smooth navigation.
            Customers can explore various product categories, view detailed
            descriptions, and compare prices before making a purchase. The
            website supports essential functionalities such as user
            authentication, real-time cart updates, order tracking, and secure
            online payments, ensuring reliability and trust. For vendors, Quick
            Cart offers an easy-to-use dashboard to manage inventory, update
            product information, and analyze sales performance. The platform
            also integrates AI-based recommendations to personalize user
            experiences, helping customers discover products they are most
            likely to purchase. Overall, Quick Cart reflects the next generation
            of e-commerce solutions—fast, interactive, and customer-centric. It
            demonstrates the perfect blend of technology, usability, and
            innovation, making online shopping more accessible and enjoyable for
            everyone.
          </p>
        </div>

        <div className="w-1/2 flex items-center justify-start md:justify-center">
          <div>
            <h2 className="font-medium text-gray-900 mb-5">Company</h2>
            <ul className="text-sm space-y-2">
              <li>
                <a className="hover:underline transition" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:underline transition" href="#">
                  About us
                </a>
              </li>
              <li>
                <a className="hover:underline transition" href="#">
                  Contact us
                </a>
              </li>
              <li>
                <a className="hover:underline transition" href="#">
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-1/2 flex items-start justify-start md:justify-center">
          <div>
            <h2 className="font-medium text-gray-900 mb-5">Get in touch</h2>
            <div className="text-sm space-y-2">
              <p>+91 8306148803</p>
              <p>saxena.akshat0405@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      <p className="py-4 text-center text-xs md:text-sm">
        Copyright 2025 © All Right Reserved.
      </p>
    </footer>
  );
};

export default Footer;
