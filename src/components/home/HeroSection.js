import { ABOUT_ROUTE, PRODUCTS_ROUTE } from "@/constants/routes";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="py-12 md:py-24 bg-linear-to-r from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        {/* Hero content */}
        <div className="flex flex-col md:flex-row items-center gap-5">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 dark:text-gray-200">
              Elegant  <span className="text-primary">Fashion</span> Products
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
               Where modern trends meet refined style — explore clothing that brings out your confidence. <br/>
               <span className="text-indigo-600 font-medium">Discover carefully crafted designs</span> that blend comfort, elegance, and timeless appeal.
            </p>
            <div className="flex space-x-4">
              <Link
                href={PRODUCTS_ROUTE}
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary font-medium transition duration-300"
              >
                Shop Now
              </Link>
              <Link
                href={ABOUT_ROUTE}
                className="border border-primary text-primary px-6 py-2 rounded-lg dark:text-white hover:bg-primary hover:text-white font-medium transition duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -left-4 -top-4 w-full h-full bg-primary/20 rounded-2xl" />
              <Image
                className="rounded-2xl shadow-lg object-cover relative"
                src="/assets/images/hero-img.png"
                alt=""
                height={600}
                width={800}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
