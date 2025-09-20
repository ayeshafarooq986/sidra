export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-blue-700 mb-4">About Tech Engineers</h2>
      <p className="text-gray-700 mb-4">
        Tech Engineers is a leading firm specializing in civil, mechanical, and software engineering solutions.  
        With years of experience, we have worked on projects ranging from smart buildings to modern infrastructure.
      </p>
      <p className="text-gray-700 mb-4">
        Our mission is to bring technology and engineering together to solve real-world problems,  
        ensuring safety, durability, and sustainability.
      </p>
      <img
        src="image.jpeg"
        alt="Engineering Team"
        className="rounded-lg shadow-md mt-6 mx-auto w-2/3"
      />
    </section>
  );
}
