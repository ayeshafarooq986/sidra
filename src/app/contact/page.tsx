export default function ContactPage() {
  return (
    <section className="max-w-6xl mx-auto bg-gray-50 p-8 rounded-lg shadow-md flex flex-col md:flex-row gap-10 items-center">
      {/* Left side image */}
      <div className="md:w-1/2 w-full">
        <img
          src="imag.jpeg"
          alt="Contact Engineers"
          className="rounded-lg shadow-lg w-full h-[400px] object-cover"
        />
      </div>

      {/* Right side form */}
      <div className="md:w-1/2 w-full">
        <h2 className="text-4xl font-bold text-blue-700 text-center mb-6">
          Contact Us
        </h2>
        <p className="text-gray-700 text-center mb-8">
          Have a project in mind? Let’s discuss how <b>Tech Engineers</b> can help you
          build the future.
        </p>

        <form className="space-y-5">
          <div>
            <label className="block text-left font-medium text-gray-600 mb-2">
              Your Name
            </label>
            <input
              type="text"
              placeholder="ayesha"
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-left font-medium text-gray-600 mb-2">
              Your Email
            </label>
            <input
              type="ayeshaa75668@gmail.com"
              placeholder="Enter your email"
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-left font-medium text-gray-600 mb-2">
              Your Message
            </label>
            <textarea
              rows={4}
              placeholder="Write your message..."
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800"
          >
            Send Message
          </button>
        </form>

        <p className="text-gray-500 text-center text-sm mt-8">
          © {new Date().getFullYear()} Tech Engineers. All rights reserved.
        </p>
      </div>
    </section>
  );
}
