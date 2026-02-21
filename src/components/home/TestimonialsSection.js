import Image from "next/image";
import { FaStar } from "react-icons/fa";

const TestimonialsSection = () => {
  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <div className="flex items-center mb-4 space-x-4">
              <Image
                src="https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=128"
                alt="john"
                className="h-12 w-12 rounded-full object-cover"
                height={64}
                width={64}
              />
              <div>
                <h4 className="font-medium text-xl text-gray-800 dark:text-gray-100">
                  Nikhil Shreshtha
                </h4>
                <div className="flex text-yellow-500 text-sm">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-justify">
              Bastraa has completely changed the way I shop for fashion online. The quality of the fabric, attention to detail, and accurate sizing really stand out. 
              Every item I received matched the product images perfectly, and the comfort level exceeded my expectations. I also appreciate how affordable the prices are .
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <div className="flex items-center mb-4 space-x-4">
              <Image
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=128"
                alt="john"
                className="h-12 w-12 rounded-full object-cover"
                height={64}
                width={64}
              />
              <div>
                <h4 className="font-medium text-xl text-gray-800 dark:text-gray-100">
                  Aastha Rai
                </h4>
                <div className="flex text-yellow-500 text-sm">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-justify">
            Shopping from Bastraa has been a smooth and satisfying experience. From browsing the collection to placing the order, everything felt simple and user-friendly. 
            The clothes are stylish, durable, and perfect for daily wear. Delivery was on time, and the packaging was neat, which made the overall experience even better.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <div className="flex items-center mb-4 space-x-4">
              <Image
                src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?q=80&w=128"
                alt="john"
                className="h-12 w-12 rounded-full object-cover"
                height={64}
                width={64}
              />
              <div>
                <h4 className="font-medium text-xl text-gray-800 dark:text-gray-100">
                  Aman Gupta
                </h4>
                <div className="flex text-yellow-500 text-sm">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-justify">
              What I love most about Bastraa is the balance between modern design and comfort. The outfits feel trendy without compromising on quality. 
              I have ordered multiple times, and every product has been consistent in terms of fabric, stitching, and fit. It’s rare to find such reliability in online fashion stores.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
