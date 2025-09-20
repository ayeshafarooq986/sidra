export default function HomePage() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold text-blue-700 mb-6">Welcome to Tech Engineers</h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        We provide innovative engineering solutions for construction, design, and technology projects.  
        Our team of experts ensures quality, precision, and excellence in every service we offer.
      </p>
      <img
        src="img.jpg"
        alt="Engineering Project"
        className="rounded-lg shadow-lg mt-8 mx-auto w-3/4"
      />
    </section>
  );
}
