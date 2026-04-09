import { useState } from "react";

const Contact = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "",
    message: ""
  });
  

  // handle change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://127.0.0.1:8000/api/contact/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    alert(data.message);

    // reset form
    setForm({
      name: "",
      email: "",
      phone: "",
      topic: "",
      message: ""
    });
  };

  return (
    <section className="bg-black text-white py-12 px-4 sm:px-6 lg:px-20">

      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-400">
          Contact Champion Book Support
        </h2>
        <p className="text-gray-400 mt-3 text-sm sm:text-base">
          Our team is available 24/7 to assist you
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-[#111827] border border-gray-700 rounded-xl p-6 sm:p-8 shadow-lg relative">

        <div className="absolute left-0 top-0 h-full w-1 bg-yellow-400 rounded-l-xl"></div>

        <h3 className="text-lg sm:text-xl font-semibold mb-6">
          Get in Touch With Our Team
        </h3>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Full Name"
            className="w-full p-3 bg-black border border-gray-700 rounded-md"
          />

          {/* Email */}
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full p-3 bg-black border border-gray-700 rounded-md"
          />

          {/* Phone */}
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full p-3 bg-black border border-gray-700 rounded-md"
          />

          {/* Select */}
          <select
            name="topic"
            value={form.topic}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-gray-700 rounded-md"
          >
            <option value="">Select Topic</option>
            <option>Account Issue</option>
            <option>Payment Issue</option>
            <option>Technical Support</option>
          </select>

          {/* Message */}
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Message"
            className="w-full p-3 bg-black border border-gray-700 rounded-md"
          />

          <button className="w-full bg-yellow-400 text-black py-3 rounded-md">
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
};

export default Contact;