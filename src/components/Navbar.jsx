import React from "react";

const Navbar = () => {
  return (
    <div className="navbar shadow-lg sticky top-0 z-10 bg-base-100 rounded-md">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow text-white text-xl bg-[#6EB356]"
          >
            <li>
              <a href="https://seedkart.store/products" target="_blank">
                Products
              </a>
            </li>
            <li>
              <a href="https://seedkart.store/pages/about-us" target="_blank">
                About
              </a>
            </li>
            <li>
              <a href="https://seedkart.store/login" target="_blank">
                Login
              </a>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">
          <img
            src="https://seedkart.store/public/uploads/media/HDcfEKHCCj8NloqEztxR9D6GSz8WGovTm6CdLblt.png"
            width={100}
            height={100}
            alt="logo"
          />
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-xl font-semibold gap-10">
          <li className="rounded-2xl border-1 hover:bg-black hover:text-white">
            <a href="https://seedkart.store/products" target="_blank">
              Products
            </a>
          </li>
          <li className="rounded-2xl border-1 hover:bg-black hover:text-white">
            <a href="https://seedkart.store/pages/about-us" target="_blank">
              About
            </a>
          </li>
          <li className="rounded-2xl border-1 hover:bg-black hover:text-white">
            <a href="https://seedkart.store/login" target="_blank">
              Login
            </a>
          </li>
        </ul>
      </div>
      <div className="navbar-end ">
        <a
          href="https://seedkart.store/"
          target="_blank"
          className="hover:bg-black hover:text-white border-2 rounded-md text-2xl font-semibold px-5 py-2"
        >
          Visit
        </a>
      </div>
    </div>
  );
};

export default Navbar;
