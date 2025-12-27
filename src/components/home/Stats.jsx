export default function Stats() {
  return (
    <section className="flex flex-col md:flex-row justify-around mt-20 mb-10 text-center space-y-6 md:space-y-0 animate-fadeInUp">
      <div>
        <h3 className="text-2xl font-bold">10,000+</h3>
        <p className="text-gray-600">Users</p>
      </div>
      <div>
        <h3 className="text-2xl font-bold">200+</h3>
        <p className="text-gray-600">Tools</p>
      </div>
      <div>
        <h3 className="text-2xl font-bold">25+</h3>
        <p className="text-gray-600">Countries</p>
      </div>
    </section>
  );
}
