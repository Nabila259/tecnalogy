 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-100 text-gray-800 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#contact" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#about" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">⚙️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-gray-200 to-gray-300"
      >
        <h1 className="text-5xl font-extrabold mb-4 text-blue-700">Engineering Solutions ⚙️</h1>
        <p className="text-lg max-w-2xl mb-6 text-gray-600">
          Innovative engineering services, designs, and technology solutions for a modern world.
        </p>
        <a
          href="#services"
          className="bg-blue-700 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-blue-800 transition"
        >
          Explore Services
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Engineering Services</h2>
          <p className="text-gray-500 mb-12">We provide top-notch engineering expertise across multiple domains.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🏗️ Civil Engineering</h3>
              <p>Infrastructure, construction, and structural design services.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">⚡ Electrical Engineering</h3>
              <p>Power systems, smart grids, and energy solutions.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">💻 Software Engineering</h3>
              <p>Custom software, automation, and digital platforms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-gray-200">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🏙️ Smart Cities</h3>
              <p>Engineering sustainable smart city infrastructure.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🔋 Renewable Energy</h3>
              <p>Solar, wind, and hydro energy-based projects.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🤖 Robotics</h3>
              <p>Automation and AI-driven mechanical engineering solutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are a team of professional engineers dedicated to solving complex problems and designing sustainable solutions for the future.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="mb-8 text-gray-600">Let’s discuss your engineering needs and solutions.</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@engineering.com" className="text-blue-700">info@engineering.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-blue-700">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border border-gray-400 bg-white text-gray-800 p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border border-gray-400 bg-white text-gray-800 p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border border-gray-400 bg-white text-gray-800 p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-blue-700 text-white py-3 px-6 rounded-full hover:bg-blue-800 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 text-white py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Engineering Solutions. All rights reserved.</p>
        <p>📧 info@engineering.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
