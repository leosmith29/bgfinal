import React from 'react'

const Footer = ({
    backgroundColor = "#137931",
    textColor = "white",
    copyrightText = "© 2025 copyright Policy",
    navLinks = [
        { name: "Home", href: "/" },
        { name: "Competition", href: "/competition" },
        { name: "Gala", href: "/gala" },
        { name: "Get in touch", href: "/contact" },
        { name: "Gallery", href: "/gallery" }
    ],
    className = ""
}) => {
    return (
        <footer
            className={`w-full py-8 px-4 ${className}`}
            style={{ backgroundColor, color: textColor }}
        >
            <div className="max-w-7xl mx-auto">
                {/* Navigation Links */}
                <nav className="mb-6">
                    <ul className="flex flex-wrap justify-center items-center gap-4 md:gap-8 lg:gap-12">
                        {navLinks.map((link, index) => (
                            <li key={index}>
                                <a
                                    href={link.href}
                                    className="text-sm md:text-base lg:text-lg font-medium hover:opacity-80 transition-opacity duration-200 whitespace-nowrap"
                                    style={{ color: textColor }}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Copyright */}
                <div className="text-center">
                    <p className="text-sm md:text-base opacity-90">
                        {copyrightText}
                    </p>
                </div>
            </div>
        </footer>
    )
}


// Alternative version with more footer sections
export const ExtendedFooter = ({
    backgroundColor = "#137931",
    textColor = "white",
    copyrightText = "© 2025 copyright Policy",
    mainNavLinks = [
        { name: "Home", href: "/" },
        { name: "Competition", href: "/competition" },
        { name: "Gala", href: "/gala" },
        { name: "Get in touch", href: "/contact" },
        { name: "Gallery", href: "/gallery" }
    ],
    socialLinks = [],
    companyInfo = null,
    className = ""
}) => {
    return (
        <footer
            className={`w-full py-12 px-4 ${className}`}
            style={{ backgroundColor, color: textColor }}
        >
            <div className="max-w-7xl mx-auto">
                {/* Company Info Section (if provided) */}
                {companyInfo && (
                    <div className="text-center mb-8">
                        <h3 className="text-xl md:text-2xl font-bold mb-2">
                            {companyInfo.name}
                        </h3>
                        {companyInfo.description && (
                            <p className="text-sm md:text-base opacity-80 max-w-2xl mx-auto">
                                {companyInfo.description}
                            </p>
                        )}
                    </div>
                )}

                {/* Main Navigation */}
                <nav className="mb-8">
                    <ul className="flex flex-wrap justify-center items-center gap-4 md:gap-8 lg:gap-12">
                        {mainNavLinks.map((link, index) => (
                            <li key={index}>
                                <a
                                    href={link.href}
                                    className="text-sm md:text-base lg:text-lg font-medium hover:opacity-80 transition-opacity duration-200 whitespace-nowrap"
                                    style={{ color: textColor }}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Social Links (if provided) */}
                {socialLinks.length > 0 && (
                    <div className="flex justify-center gap-6 mb-8">
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-2xl hover:opacity-80 transition-opacity duration-200"
                                style={{ color: textColor }}
                                aria-label={social.name}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                )}

                {/* Copyright */}
                <div className="text-center border-t border-opacity-20 pt-6" style={{ borderColor: textColor }}>
                    <p className="text-sm md:text-base opacity-90">
                        {copyrightText}
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
// Usage Examples:
/*
// Basic Footer
<Footer />

// Custom Footer
<Footer 
    backgroundColor="#0F5E24"
    navLinks={[
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Contact", href: "/contact" }
    ]}
    copyrightText="© 2025 My Company. All rights reserved."
/>

// Extended Footer with social links
<ExtendedFooter 
    companyInfo={{
        name: "Your Company Name",
        description: "Building the future with innovative solutions."
    }}
    socialLinks={[
        { name: "Facebook", href: "#", icon: "📘" },
        { name: "Twitter", href: "#", icon: "🐦" },
        { name: "Instagram", href: "#", icon: "📷" }
    ]}
/>
*/