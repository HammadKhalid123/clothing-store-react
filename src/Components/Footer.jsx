import React from 'react'
import { FaInstagram } from "react-icons/fa6";
import { TbBrandTwitter } from "react-icons/tb";
import { LiaFacebookF } from "react-icons/lia";
function Footer() {
  return (
    <div>

       <footer className="bg-[#5a562f] text-white pb-20 px-6 md:px-20 mt-16 pt-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className=" flex flex-col gap-8">
            <h2 className="text-[40px] font-bold">LOGO</h2>
            <p className="font-semibold text-[20px]">SOCIAL MEDIA</p>
            <div className="flex gap-4 mt-2 scale-150 pl-12">
              <TbBrandTwitter />
              <FaInstagram />
              <LiaFacebookF />
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-2">SHOP</h3>
            <ul className="space-y-6 mb-11">
              <li>
                <a href="#" className="hover:underline">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Overview
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Releases
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-7">COMPANY</h3>
            <ul className="space-y-6 mb-11">
              <li>
                <a href="#" className="hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  News
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">STAY UP TO DATE</h3>
            <div className="flex border border-gray-400 rounded">
              <input
                type="email"
                placeholder="Enter your email"
                className="p-2 w-full bg-transparent outline-none"
              />
              <button className="bg-gray-300 text-black px-4 py-2 font-bold">
                SUBMIT
              </button>
            </div>
          </div>
        </div>

        <div className="border-t-[2px] border-sky-400 mt-6 pt-4 flex justify-center gap-6 text-sm">
          <a href="#" className="hover:underline">
            Terms
          </a>
          <a href="#" className="hover:underline">
            Privacy
          </a>
          <a href="#" className="hover:underline">
            Cookies
          </a>
        </div>
      </footer>
    </div>
  )
}

export default Footer