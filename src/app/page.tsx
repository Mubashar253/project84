import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-10">
      {/* ✅ Left Text */}
      <div className="space-y-6 max-w-xl">
        <h1 className="text-5xl font-extrabold text-blue-700">
          Welcome to Mubashar AI
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          We build intelligent digital solutions powered by Artificial
          Intelligence to transform businesses and the world. 🚀
        </p>
      </div>

      {/* ✅ Right Image */}
      <div>
        <Image
          src="/hassan.jpg"
          alt="AI Illustration"
          width={500}
          height={400}
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}
