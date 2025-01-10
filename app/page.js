import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex flex-col justify-center items-center min-h-screen text-gray-800 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/masuriiee.jpg"
          alt="Cityscape Background"
          layout="fill"
          objectFit="cover"
          className="opacity-100"
        />
      </div>

      {/* White Overlay */}
      <div className="absolute inset-0 bg-white opacity-70 z-0"></div>

      {/* Main Content */}
      <header className="text-center z-10 mb-8">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to Doon Ride</h1>
        <p className="text-xl font-medium">
          Your trusted partner for seamless travel in Dehradun.
        </p>
      </header>
      <section className="w-full max-w-3xl bg-white rounded-lg shadow-lg p-6 text-center border border-gray-200 z-10">
        <h2 className="text-2xl font-semibold mb-4">About Doon Ride</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Plan your trips within Dehradun effortlessly with Doon Ride. Whether
          you need a ride to work, a scenic destination, or just exploring the
          city, we've got you covered. Enter your origin and destination to get
          started.
        </p>
        <Link
          href="/request"
          className="bg-blue-500 text-white px-6 py-3 rounded-full font-bold shadow-md hover:shadow-lg hover:bg-blue-600 transition-all duration-200">
          Make a Trip Request
        </Link>
      </section>
      <footer className="mt-12 text-center z-10">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} Doon Ride. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
