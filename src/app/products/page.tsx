import Image from "next/image";

export default function Products() {
  // Tum apni images yahan add kar sakti ho
  const products = [
    {
      name: "Nike Air Max 270",
      price: "$180",
      image: "/airmax.png", // apni file ka naam yahan lagao
    },
    {
      name: "Nike ZoomX",
      price: "$220",
      image: "/zoomx.png",
    },
    {
      name: "Air Force 1",
      price: "$130",
      image: "/force.png",
    },
    {
      name: "Nike Blazer Mid",
      price: "$150",
      image: "/mid.png",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-12">
        Our Featured Products
      </h1>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {products.map((p, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition-transform duration-300"
          >
            <div className="relative w-full h-60 bg-gray-100">
              <Image
                src={p.image}
                alt={p.name}
                fill
                className="object-contain p-4"
              />
            </div>

            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold mb-1">{p.name}</h2>
              <p className="text-gray-600 mb-3">{p.price}</p>
              <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
