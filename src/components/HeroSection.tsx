import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import campusImage from "@/assets/college-campus.jpg.avif";

const HeroSection = () => {
  return (
    <section id="home" className="w-full">

      {/* Hero Minimal Banner */}
      <div className="relative h-[420px]">
        <img
          src={campusImage}
          alt="Campus"
          className="w-full h-full object-cover brightness-75 rounded-b-lg"
        />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Welcome to D Y Patil College
          </h1>
          <p className="mt-3 text-lg md:text-xl opacity-90">
            Engineering. Innovation. Excellence.
          </p>

          <Button className="mt-6 bg-white text-black hover:bg-gray-200">
            Explore Programs
          </Button>
        </div>
      </div>

      {/* Simple Stats */}
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">

        <Card className="p-6 text-center">
          <h3 className="text-3xl font-semibold text-gray-900">40+</h3>
          <p className="text-gray-500 mt-1">Years of Academic Legacy</p>
        </Card>

        <Card className="p-6 text-center">
          <h3 className="text-3xl font-semibold text-gray-900">100%</h3>
          <p className="text-gray-500 mt-1">Placement Assistance</p>
        </Card>

        <Card className="p-6 text-center">
          <h3 className="text-3xl font-semibold text-gray-900">64 LPA</h3>
          <p className="text-gray-500 mt-1">Highest Package Offered</p>
        </Card>

      </div>
    </section>
  );
};

export default HeroSection;
