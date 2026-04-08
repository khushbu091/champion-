import React from "react";
import { FaLock, FaHeadset, FaBolt, FaUserPlus, FaCrown, FaSignInAlt } from "react-icons/fa";


const Home = () => {
  const features = [
    {
      icon: <FaLock />,
      title: "A Secure & Trusted Platform",
      desc: "Your data and money are always safe. The official website uses advanced encryption and regular updates to protect every login and transaction."
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      desc: "Need help with login, registration, or your ID? Our support team is always available via live chat, WhatsApp, or email."
    },
    {
      icon: <FaBolt />,
      title: "Instant Withdrawals",
      desc: "No waiting for your winnings. Withdrawals are processed within minutes through secure payment channels."
    },
    {
      icon: <FaUserPlus />,
      title: "Simple Account Setup",
      desc: "Creating your account takes only a few minutes. Designed to be quick and easy for everyone."
    },
    {
      icon: <FaCrown />,
      title: "Premium Betting Access",
      desc: "Unlock exclusive tools, live updates, and insights that give you an edge in betting."
    },
    {
      icon: <FaSignInAlt />,
      title: "Fast & Reliable Login",
      desc: "Quick and secure login with optimized servers ensuring smooth access anytime."
    }
  ];

  return (
    <>
    <div className="min-h-screen w-full bg-black text-white px-6 pt-6">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div className="space-y-6">
          <h1
            className="text-2xl md:text-4xl font-bold leading-tight text-yellow-400"
            style={{ color: "#FFD700" }}
          >
            Champion Book: The <br /> Most Trusted Online Betting Platform
          </h1>

          <p className="text-gray-300 text-base md:text-sm text-left pt-10">
            Welcome to Champion Book, the online betting game-changer of all time.
            Betting isn’t just about chance; it’s about timing, strategy, and
            choosing the right platform. In India, the Champion Book is your
            trusted gateway to a safe, authorized, and rewarding betting
            experience.
          </p>

          <p className="text-gray-300 text-base md:text-sm text-left">
            Our platform ensures every user enjoys an outstanding experience
            with over 60,000 live events per month, fast payouts, and fully
            encrypted transactions. Whether you’re new or experienced, your
            verified ID gives you access to advanced tools and smart betting
            features.
          </p>

          <p className="text-gray-300 text-base md:text-sm text-left">
            Ready to start placing wise bets and winning big? Create your account
            in just a few minutes and begin your journey toward successful online
            gaming.{" "}
            <span className="font-semibold">
              Unlimited wins with one secure ID – only on Champion Book!
            </span>
          </p>

          <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition mt-10">
            Get Your ID Now
          </button>
        </div>

        {/* Right Card */}
        <div className="w-full flex justify-center">
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-2xl p-1 shadow-2xl w-full max-w-md">
            
            <div className="bg-black rounded-2xl p-6 flex flex-col items-center text-center space-y-4">
              
              <h2
                className="text-xl font-bold text-yellow-400"
                style={{ color: "#59ff00ff" }}
              >
                Welcome To Official Site Of
              </h2>

              <h1
                className="text-3xl font-extrabold text-yellow-500"
                style={{ color: "#FFD700" }}
              >
                Champion BOOK
              </h1>

              <p className="text-gray-400">King of online world</p>

              <div className="text-2xl font-semibold mt-4">
                Get Champion Book ID
              </div>

              <button className="bg-green-500 px-5 py-2 rounded-full text-white font-medium hover:bg-green-400 transition">
                WhatsApp Now
              </button>

              <div className="mt-6 text-yellow-400 text-sm">
                🎲 🎰 🃏 Casino • Slots • Betting
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <button className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-500 text-white px-5 py-3 rounded-full shadow-lg">
        Get Champion Book ID
      </button>
    </div>
    <section className="bg-black max-w-6xl mx-auto text-gray-300 px-4 sm:px-6 lg:px-20">
      
      {/* Heading */}
      <div className="flex items-center gap-4 mb-6">
  
      <div className="w-1 h-8 bg-yellow-400"></div>

      <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-[90px] font-extrabold text-yellow-400 leading-tight">
        What is Champion Book?
      </h2>

    </div>

      {/* Description */}
      <p className="mb-6 text-sm sm:text-base leading-6 max-w-5xl">
        <span className="font-semibold text-white">Champion Book</span> is one of India’s most popular and trusted online betting platforms. 
        It is known for its secure system, smooth user experience, and wide variety of games.
      </p>

      {/* List */}
      <ul className="space-y-3 text-sm sm:text-base leading-6 max-w-5xl">
        <li>
          • <span className="font-semibold text-white">Sports Betting:</span> Bet on cricket, football, tennis, and more. Famous for IPL betting and live cricket betting.
        </li>

        <li>
          • <span className="font-semibold text-white">Casino Games:</span> Play Teen Patti, Andar Bahar, and enjoy live casino experiences.
        </li>

        <li>
          • <span className="font-semibold text-white">Real-Time Betting:</span> Place bets while the match is live for added excitement.
        </li>

        <li>
          • <span className="font-semibold text-white">Payment Options:</span> Supports UPI, Paytm, Google Pay, PhonePe, and bank transfers for fast deposits and withdrawals.
        </li>

        <li>
          • <span className="font-semibold text-white">Easy Registration:</span> Get your Champion Book ID through a verified agent and start betting instantly.
        </li>

        <li>
          • <span className="font-semibold text-white">Device Friendly:</span> Works smoothly on both mobile and desktop.
        </li>

        <li>
          • <span className="font-semibold text-white">Customer Support:</span> 24/7 help available on WhatsApp and Telegram.
        </li>

        <li>
          • <span className="font-semibold text-white">Responsible Gambling:</span> Encourages safe and controlled betting.
        </li>
      </ul>

      {/* Bottom Line */}
      <p className="mt-6 text-sm sm:text-base leading-6 max-w-5xl">
        In short, <span className="font-semibold text-white">Champion Book</span> is a complete betting platform — combining entertainment, security, and convenience for both casual players and professional bettors.
      </p>

    </section>
    <section className="max-w-6xl bg-black mx-auto text-white py-14 px-4 sm:px-6 lg:px-16">
      
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Why Choose Champion Book Online?
        </h2>

        <div className="w-16 h-1 bg-yellow-400 mx-auto my-3"></div>

        <p className="text-gray-400 text-sm sm:text-base leading-6">
          Picking the right betting platform matters. <span className="text-white font-semibold">Champion Book</span> is built to give you a safe, simple, and rewarding experience. 
          With advanced technology and a strong reputation, we make sure every user feels comfortable and supported.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-[#1f2937] p-6 rounded-xl border border-gray-700 
            transition duration-300 ease-in-out
            hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] 
            hover:border-yellow-400 
            hover:-translate-y-2"
          >
            {/* Icon */}
            <div className="w-12 h-12 flex items-center justify-center rounded-full border border-yellow-400 text-yellow-400 text-xl mb-4 
            transition hover:bg-yellow-400 hover:text-black">
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="font-semibold mb-2">{item.title}</h3>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-5">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="text-center mt-10">
        <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition">
          Get Your Champion Book ID Now
        </button>
      </div>

    </section>
    </>
  );
}

export default Home;