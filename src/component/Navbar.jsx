import React, { useState } from "react";
import { Link } from "react-router";
import { FiMenu, FiX } from "react-icons/fi"; // react-icons for hamburger
import Logo from "../assets/imgs/BFG-logo.png";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinksLeft = [
        { path: "/", label: "Home" },
        { path: "/register", label: "Register" },
        { path: "/competition", label: "Competition" },
    ];

    const navLinksRight = [
        { path: "/gala", label: "GALA" },
        { path: "/register", label: "Register" },
        { path: "/contact", label: "Contact Us" },
    ];

    return (
        <nav className="w-full h-20 flex  items-center px-6 md:px-20 text-white absolute top-0 left-0">
            {/* Logo */}


            <div className="flex gap-20 m-auto items-center">
                {/* Desktop Links */}
                <div className="hidden md:flex gap-12">
                    {navLinksLeft.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="hover:text-green-400 transition-colors duration-200"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
                <Link to="/" className="flex items-center gap-2">
                    <img src={Logo} width={90} alt="logo" />
                </Link>
                <div className="hidden md:flex gap-12">
                    {navLinksRight.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="hover:text-green-400 transition-colors duration-200"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

            </div>
            {/* Mobile Menu Button */}
            <button
                className="md:hidden flex items-center"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-20 left-0 w-full bg-black/90 text-white flex flex-col items-center py-6 gap-6 md:hidden">
                    {[...navLinksLeft, ...navLinksRight].map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className="hover:text-green-400 transition-colors duration-200"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
