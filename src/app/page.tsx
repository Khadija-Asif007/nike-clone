import Image from "next/image";

export default function Home() {
  return (
    <section className="text-center py-20 px-6">
      <h1 className="text-6xl font-extrabold mb-10">NIKE CLONE</h1>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        {/* Left Text */}
        <div className="md:w-1/3 text-left space-y-4">
          <h2 className="text-3xl font-semibold">Unleash Your Potential</h2>
          <p className="text-gray-600">
            Nike inspires athletes around the world with innovative designs and top-quality products.
          </p>
        </div>

        {/* Center Image */}
        <div className="md:w-1/3">
          <Image
            src="/hero.jpg"
            alt="Nike Shoes"
            width={500}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Right Text */}
        <div className="md:w-1/3 text-left space-y-4">
          <h2 className="text-3xl font-semibold">Built for Performance</h2>
          <p className="text-gray-600">
            Every product represents excellence — from the track to the street.
          </p>
        </div>
      </div>

      {/* Text below image */}
      <div className="mt-16 max-w-3xl mx-auto text-lg text-gray-700">
        <p>
          Nike stands for innovation and inspiration. From iconic sneakers to sportswear, 
          the brand continues to redefine what performance and comfort mean.
        </p>
      </div>
    </section>
  );
}
