export default function Contact() {
  return (
    <section className="py-20 px-6 text-center">
      <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
      <form className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-md space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 p-3 rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 p-3 rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-gray-300 p-3 rounded-lg h-32"
        ></textarea>
        <button
          type="submit"
          className="bg-black text-white w-full py-3 rounded-lg hover:bg-gray-800"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
