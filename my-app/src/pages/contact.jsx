

const Contact = () => {
  return (
    <section className="bg-black text-white py-12 px-4 sm:px-6 lg:px-20">

      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-400">
          Contact Champion Book Support
        </h2>
        <p className="text-gray-400 mt-3 text-sm sm:text-base">
          Our dedicated team is available 24/7 to assist with your sports insights,
          account questions, and technical support needs
        </p>
      </div>

      {/* Form Card */}
      <div className="max-w-3xl mx-auto bg-[#111827] border border-gray-700 rounded-xl p-6 sm:p-8 shadow-lg relative">

        {/* Left Border */}
        <div className="absolute left-0 top-0 h-full w-1 bg-yellow-400 rounded-l-xl"></div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-semibold mb-6">
          Get in Touch With Our Team
        </h3>

        <form className="space-y-5">

          {/* Name */}
          <div>
            <label className="text-sm text-gray-300">Your Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-md text-sm focus:outline-none focus:border-yellow-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-300">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-md text-sm focus:outline-none focus:border-yellow-400"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-gray-300">
              Phone Number (Optional)
            </label>
            <input
              type="text"
              placeholder="Enter your phone number"
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-md text-sm focus:outline-none focus:border-yellow-400"
            />
          </div>

          {/* Select */}
          <div>
            <label className="text-sm text-gray-300">
              How Can We Help You?
            </label>
            <select className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-md text-sm focus:outline-none focus:border-yellow-400">
              <option>Select a topic</option>
              <option>Account Issue</option>
              <option>Payment Issue</option>
              <option>Technical Support</option>
            </select>
          </div>

          {/* Textarea */}
          <div>
            <label className="text-sm text-gray-300">
              Detailed Description
            </label>
            <textarea
              rows="4"
              placeholder="Please describe your inquiry in detail..."
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-md text-sm focus:outline-none focus:border-yellow-400"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-3 rounded-md font-semibold hover:bg-yellow-500 transition"
          >
            Send Message to Support Team
          </button>

        </form>
      </div>

    </section>
  );
};

export default Contact;