export default function Steps() {
  return (
    <section className="mt-20 text-center px-6 animate-fadeInUp">
      <h2 className="text-2xl font-bold mb-8">Simple. Rewarding. Calm.</h2>
      <div className="flex flex-col md:flex-row justify-center gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-primary text-xl font-bold mb-2">1</h3>
          <p>Sign up</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-primary text-xl font-bold mb-2">2</h3>
          <p>Organize your tools</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-primary text-xl font-bold mb-2">3</h3>
          <p>Earn rewards</p>
        </div>
      </div>
    </section>
  );
}
