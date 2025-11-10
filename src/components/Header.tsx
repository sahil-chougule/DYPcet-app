import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/dyp-logo.png.png";

const Header = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about-us" },
    { label: "Academics", href: "#academics" },
    { label: "Admissions", href: "#admissions" },
    { label: "Placements", href: "#placements" },
    { label: "Research", href: "#research" },
    { label: "Campus Life", href: "#campus-life" },
    { label: "Career", href: "#career" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo + Text */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="logo" className="h-12 w-12 object-contain" />
          <div className="leading-tight">
            <h1 className="text-xl font-semibold tracking-tight">D Y Patil College</h1>
            <p className="text-xs text-gray-500">Engineering & Technology</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-700">
          {navItems.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className="hover:text-blue-600 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="md:hidden">
            <Menu className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72 pt-10">
            <nav className="flex flex-col space-y-4 text-lg">
              {navItems.map((item) => (
                <a 
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-gray-700 hover:text-blue-600 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

      </div>
    </header>
  );
};

export default Header;
