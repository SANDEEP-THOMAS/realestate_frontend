import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { homePropertyApi } from "../services/allApi";
import { Link } from "react-router-dom";

function Home() {
  const [allHomeProperty, setallHomeProperty] = useState([]);

  const getHomeProperty = async () => {
    const result = await homePropertyApi();
    setallHomeProperty(result.data);
  };
  console.log(allHomeProperty);

  // console.log(allHomeProperty.images[0]);

  const backendUrl = import.meta.env.VITE_SERVER_URL;

  useEffect(() => {
    getHomeProperty();
  }, []);

  return (
    <>
      <Navbar />

      <div
        className="relative bg-cover bg-center h-screen w-full"
        style={{
          backgroundImage: `url(https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/zpbb0umxc9yidwlufh5h)`,
        }}
      >
        {/* Overlay with subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-6">
          <h1 className="text-center md:text-6xl text-4xl font-extrabold text-white drop-shadow-lg">
            Find Your Dream Home
          </h1>

          <p className="text-lg md:text-2xl text-gray-100 font-medium mt-4 mb-8 text-center max-w-2xl">
            Discover premium listings in the best locations — fast, simple, and
            beautiful.
          </p>

          {/* <div className="flex flex-col md:flex-row gap-4 w-full max-w-xl">
            <input
              type="text"
             
              placeholder="Search by city or locality"
              className="w-full md:w-80 px-4 py-3 rounded-md text-black bg-white border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow shadow-sm"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold shadow-md transition-all">
              Search
            </button>
          </div> */}
        </div>
      </div>

      {/* Featured Properties */}
      <div className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Listings
        </h2>

        <div className="md:grid grid-cols-3 gap-3">
          {allHomeProperty.length > 0 &&
            allHomeProperty.map((item, index) => {
              return (
                <div key={index} className="">
                  <img
                    src={
                      item?.images?.[0]?.filename
                        ? `${import.meta.env.VITE_SERVER_URL}/Imguploads/${
                            item.images[0].filename
                          }`
                        : "/default-placeholder.jpg"
                    }
                    alt="no image"
                    className="w-full"
                  />
                  <h3 className="text-xl font-semibold mb-2">{item?.title}</h3>
                  <p className="text-gray-600 mb-2">
                    {item?.description?.substring(0, 20) + "..."}
                  </p>
                  <p className="text-sm text-gray-500">{item?.location}</p>
                </div>
              );
            })}
        </div>
      </div>

      <div className="flex justify-center mt-10">
        <Link to="/all-properties">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-all">
            View More →
          </button>
        </Link>
      </div>

      {/* Why Choose Us */}
      <section className="py-15 bg-white text-center px-6">
        <h2 className="text-3xl font-bold mb-6">Why Choose Our Platform?</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div>
            <h3 className="text-xl font-semibold">Verified Listings</h3>
            <p className="text-gray-600 mt-2">
              All properties are manually verified by our team.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Expert Support</h3>
            <p className="text-gray-600 mt-2">
              Talk to real estate advisors anytime you need help.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Easy Paperwork</h3>
            <p className="text-gray-600 mt-2">
              We help you with documentation and legal formalities.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="test" className="py-16 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold text-center my-10">
          What Our Clients Say
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-700 italic">
              "Found a great 2BHK through this site. The process was super
              easy!"
            </p>
            <p className="text-right mt-4 font-semibold">
              – Ramesh K., Bangalore
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-700 italic">
              "Helpful staff, good listings, and no fake ads. I recommend this
              platform."
            </p>
            <p className="text-right mt-4 font-semibold">– Sneha P., Pune</p>
          </div>
        </div>
      </section>

      {/* about section */}

      <section id="About" className="bg-white py-12 px-4 md:px-8 lg:px-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">About Us</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We are a modern real estate platform helping users find, list, and
            manage properties effortlessly. Whether you're a buyer, seller, or
            agent – our mission is to simplify the real estate journey for
            everyone with a user-friendly and secure experience.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-700 text-white text-center px-4">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Buy or Sell Property?
        </h2>
        <p className="mb-6">
          Join thousands of happy users. Start your real estate journey today.
        </p>
        {/* <button className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-xl hover:bg-gray-100">
          Get Started
        </button> */}
      </section>
    </>
  );
}

export default Home;
