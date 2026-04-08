import img1 from "../assets/img4.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.webp";

const Faq = () => {
  return (
    <section className="max-w-6xl mx-auto bg-black text-white py-12 px-4 sm:px-6 lg:px-20 space-y-16">

      {/* SECTION 1 */}
      <div className="grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT TEXT */}
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-400 mb-4">
            How to Bet on Champion Website – Step-by-Step Beginner Guide
          </h2>

          <p className="text-gray-300 text-sm leading-6 mb-4">
            If you're new to online sports betting and want to understand how betting works on the Champion website, you're in the right place.
          </p>

          <p className="text-gray-300 text-sm leading-6 mb-4">
            This guide explains the entire process in a clear, simple, and responsible way — from preparation to placing your first bet.
          </p>

          <p className="text-gray-300 text-sm leading-6 mb-6">
            Whether you're a beginner or someone looking for a structured overview, this page will help you understand how to navigate the platform confidently.
          </p>

          <button className="bg-yellow-400 text-black px-5 py-2 mt-2 rounded font-semibold hover:bg-yellow-300 transition">
            Get Champion ID
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img src={img1} alt="" className="rounded-xl shadow-lg w-full" />
        </div>
      </div>

      {/* SECTION 2 */}
      <div className="grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <div className="order-2 lg:order-1">
          <img src={img2} alt="" className="rounded-xl shadow-lg w-full" />
        </div>

        {/* RIGHT TEXT */}
        <div className="order-1 lg:order-2">
          <h3 className="text-xl sm:text-2xl font-semibold text-yellow-400 mb-3">
            📌 Understanding Betting on the Champion Website
          </h3>

          <div className="w-16 h-1 bg-yellow-400 mb-4"></div>

          <p className="text-gray-300 text-sm leading-6 mb-4">
            Betting on the Champion Book website is designed to be user-friendly, transparent, and structured. The platform focuses on sports-based engagement where users make informed selections based on live events, data, and personal strategy.
          </p>

          <p className="text-gray-300 text-sm leading-6 mb-6">
            The goal is not speed, but clarity and control — allowing users to understand options before making decisions.
          </p>

          <button className="bg-yellow-400 text-black px-5 py-2 mt-2 rounded font-semibold hover:bg-yellow-300 transition">
            Get Champion ID
          </button>
        </div>
      </div>

      {/* SECTION 3 */}
      <div className="grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT TEXT */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-yellow-400 mb-3">
            🧠 Things to Know Before You Start
          </h3>

          <div className="w-16 h-1 bg-yellow-400 mb-4"></div>

          <p className="text-gray-300 text-sm leading-6 mb-4">
            Before placing any bets, it's important to be prepared.
          </p>

          <ul className="text-gray-300 text-sm leading-6 space-y-2 mb-6 list-disc pl-5">
            <li>Basic Requirements</li>
            <li>A verified user ID</li>
            <li>Access to the official website</li>
            <li>Basic understanding of sports formats</li>
            <li>Responsible mindset</li>
          </ul>

          <p className="text-gray-300 text-sm leading-6 mb-6">
            If you haven't created your ID yet, follow the complete guide on how to get Champion ID to ensure you start through official and secure channels.
          </p>

          <button className="bg-yellow-400 text-black px-5 py-2 mt-2 rounded font-semibold hover:bg-yellow-300 transition">
            Get Champion ID
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img src={img3} alt="" className="rounded-xl shadow-lg w-full" />
        </div>
      </div>

    </section>
  );
};

export default Faq;