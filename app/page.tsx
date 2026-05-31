
"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden relative">

      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
  <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

    <h1 className="text-xl font-bold tracking-wide">
      Growthforge
    </h1>

    <div className="hidden md:flex items-center gap-8 text-gray-300">
      <a href="#services" className="hover:text-white transition">Services</a>
      <a href="#portfolio" className="hover:text-white transition">Portfolio</a>
      <a href="#pricing" className="hover:text-white transition">Pricing</a>
      <a href="#contact" className="hover:text-white transition">Contact</a>
    </div>

    <button
      onClick={() =>
        window.open(
          "https://wa.me/917781809148?text=Hi%20I%20want%20to%20book%20a%20call",
          "_blank"
        )
      }
      className="px-6 py-2 bg-white text-black rounded-full font-semibold hover:scale-105 transition"
    >
      Book Call

    </button>

  </div>
</nav>
      
     {/* Hero Section */}
<section className="min-h-screen flex items-center justify-center px-6 relative">

  {/* 🌟 BACKGROUND GLOW  */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/10 blur-[200px] rounded-full"></div>
    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-white/5 blur-[150px] rounded-full"></div>
  </div>

  {/* CONTENT */}
  <div className="text-center max-w-5xl relative z-10">

    <h1 className="text-4xl md:text-4xl font-bold mb-6 bg-gradient-to-b from-white via-white to-gray-500 bg-clip-text text-transparent">
      Growthforge
    </h1>


    <p className="text-xl text-gray-400 mb-8">
      Premium Video Editing & Content Growth Agency
    </p>

    <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
      Content That Does not Just
      <br />
      Look Good. It Performs.
    </h2>

    <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-12">
      We help creators, coaches, SaaS founders, podcasts and brands
      scale through premium video editing, content systems, motion
      graphics and performance-focused creatives.
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-4">

      <button
        onClick={() =>
          window.open("https://wa.me/917781809148", "_blank")
        }
        className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-110 transition-all duration-300 shadow-lg"
      >
        Book A Strategy Call
      </button>

      <button
        onClick={() =>
          document.getElementById("portfolio")?.scrollIntoView({
            behavior: "smooth",
          })
        }
        className="px-8 py-4 border border-white/20 rounded-full backdrop-blur-md hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
      >
        View Our Work
      </button>

    </div>

  </div>
</section>
       
       {/* Services Section */}
<section id="services" className="py-32 px-6 border-t border-white/10">
  <div className="max-w-7xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-4">
  Services
</h2>
    <p className="text-center text-gray-400 mb-16">
      Premium creative services designed for growth.
    </p>

    <div className="grid md:grid-cols-3 gap-8">

     <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-4">
          Short Form Editing
        </h3>

        <p className="text-gray-400">
          High-retention Reels, Shorts and TikToks designed to maximize reach and engagement.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-4">
          Long Form Editing
        </h3>

        <p className="text-gray-400">
          Professional YouTube videos, interviews, courses and educational content.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-4">
          Podcast Editing
        </h3>

        <p className="text-gray-400">
          Clean audio, multi-camera editing and platform-ready podcast production.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-4">
          Motion Graphics
        </h3>

        <p className="text-gray-400">
          Premium animations and visual storytelling that make your content stand out.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-4">
          Ad Creative Editing
        </h3>

        <p className="text-gray-400">
          Conversion-focused ad creatives optimized for performance and results.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300">
        <h3 className="text-2xl font-semibold mb-4">
          Content Repurposing
        </h3>

        <p className="text-gray-400">
          Turn one piece of content into multiple assets across all major platforms.
        </p>
      </div>

    </div>

  </div>

</section>
    {/* Portfolio Section */}
<section id="portfolio" className="py-32 px-6 border-t border-white/10 relative">

  {/* Background glow */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-white/5 blur-[180px] rounded-full"></div>
  </div>

  <div className="max-w-7xl mx-auto relative z-10">

    {/* Heading */}
    <h2 className="text-5xl font-bold text-center mb-4">
      Portfolio
    </h2>

    <p className="text-center text-gray-400 mb-16">
      A glimpse of the premium content we create.
    </p>

    {/* Grid */}
    <div className="grid md:grid-cols-3 gap-8">

      {/* Card 1 */}
      <div className="group relative h-80 rounded-3xl overflow-hidden border border-white/10 bg-black">

        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/90 z-10"></div>

        <img
          src="https://images.unsplash.com/photo-1611162617474-5b21e879e113"
          className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
        />

        <div className="absolute bottom-0 p-6 z-20">
          <h3 className="text-xl font-semibold">YouTube Editing</h3>
          <p className="text-gray-400 text-sm">
            High retention storytelling edits
          </p>
        </div>

      </div>

      {/* Card 2 */}
      <div className="group relative h-80 rounded-3xl overflow-hidden border border-white/10 bg-black">

        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/90 z-10"></div>

        <img
          src="https://images.unsplash.com/photo-1589903308904-1010c2294adc"
          className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
        />

        <div className="absolute bottom-0 p-6 z-20">
          <h3 className="text-xl font-semibold">Podcast Production</h3>
          <p className="text-gray-400 text-sm">
            Multi-cam editing + clean audio mix
          </p>
        </div>

      </div>

      {/* Card 3 */}
      <div className="group relative h-80 rounded-3xl overflow-hidden border border-white/10 bg-black">

        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/90 z-10"></div>

        <img
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f"
          className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
        />

        <div className="absolute bottom-0 p-6 z-20">
          <h3 className="text-xl font-semibold">Motion Graphics</h3>
          <p className="text-gray-400 text-sm">
            Animated visuals & brand storytelling
          </p>
        </div>

      </div>

    </div>

    {/* CTA */}
    <div className="text-center mt-16">
      <button
        onClick={() =>
          window.open("https://wa.me/917781809148", "_blank")
        }
        className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-110 transition"
      >
        Get Similar Edits
      </button>
    </div>

  </div>
</section>

{/* Pricing Section */}
<section
  id="pricing"
  className="py-32 px-6 border-t border-white/10"
>
  <div className="max-w-7xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-4">
      Pricing
    </h2>

    <p className="text-center text-gray-400 mb-16">
      Flexible packages built for creators, brands and businesses.
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      {/* Starter */}
      <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300">

        <h3 className="text-3xl font-bold mb-4">
          Starter
        </h3>

        <p className="text-5xl font-bold mb-6">
          $1,000
          <span className="text-lg text-gray-400">
            /month
          </span>
        </p>

        <ul className="space-y-3 text-gray-300 mb-8">
          <li>✓ Up to 12 Short Form Videos</li>
          <li>✓ Up to 2 Long Form Videos</li>
          <li>✓ Premium Editing</li>
          <li>✓ Sound Design</li>
          <li>✓ Professional Subtitles</li>
          <li>✓ Basic Motion Graphics</li>
          <li>✓ 2 Revisions</li>
        </ul>

        <button
          onClick={() =>
            window.open("https://wa.me/917781809148")
          }
          className="w-full py-3 bg-white text-black rounded-full font-semibold"
        >
          Get Started
        </button>

      </div>

      {/* Growth */}
      <div className="p-8 rounded-3xl border border-white bg-white/10 backdrop-blur-md hover:scale-105 transition-all duration-300">

        <div className="mb-4 inline-block px-4 py-1 bg-white text-black rounded-full text-sm font-semibold">
          Most Popular
        </div>

        <h3 className="text-3xl font-bold mb-4">
          Growth
        </h3>

        <p className="text-5xl font-bold mb-6">
          $2,500
          <span className="text-lg text-gray-400">
            /month
          </span>
        </p>

        <ul className="space-y-3 text-gray-300 mb-8">
          <li>✓ Up to 25 Short Form Videos</li>
          <li>✓ Up to 4 Long Form Videos</li>
          <li>✓ Advanced Retention Editing</li>
          <li>✓ Premium Motion Graphics</li>
          <li>✓ Content Repurposing</li>
          <li>✓ Ad Creative Editing</li>
          <li>✓ Priority Turnaround</li>
          <li>✓ Monthly Strategy Session</li>
        </ul>

        <button
          onClick={() =>
            window.open("https://wa.me/917781809148")
          }
          className="w-full py-3 bg-white text-black rounded-full font-semibold"
        >
          Choose Growth
        </button>

      </div>

      {/* Authority */}
      <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300">

        <h3 className="text-3xl font-bold mb-4">
          Authority
        </h3>

        <p className="text-5xl font-bold mb-6">
          $5,000+
        </p>

        <ul className="space-y-3 text-gray-300 mb-8">
          <li>✓ Full Content Systems</li>
          <li>✓ Long + Short Form Production</li>
          <li>✓ Motion Graphics</li>
          <li>✓ Ad Creatives</li>
          <li>✓ Creative Direction</li>
          <li>✓ Dedicated Support</li>
          <li>✓ Priority Delivery</li>
          <li>✓ Custom Workflow</li>
        </ul>

        <button
          onClick={() =>
            window.open("https://wa.me/917781809148")
          }
          className="w-full py-3 bg-white text-black rounded-full font-semibold"
        >
          Contact Us
        </button>

      </div>

    </div>

  </div>
</section>
{/* Contact Section */}
<section id="contact" className="py-32 px-6 border-t border-white/10">

  <div className="max-w-4xl mx-auto text-center">

    <h2 className="text-5xl font-bold mb-6">
     Let's Work Together
    </h2>

    <p className="text-gray-400 mb-12">
      Ready to scale your content and grow your brand?
      Get in touch today.
    </p>
    {/* Contact Form */}
<div className="mt-12 max-w-2xl mx-auto">

  <form className="space-y-6">

    <input
      type="text"
      placeholder="Your Name"
      className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-white/30"
    />

    <input
      type="email"
      placeholder="Your Email"
      className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-white/30"
    />

    <input
      type="text"
      placeholder="Project Type (Podcast, Shorts, Ads, etc.)"
      className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-white/30"
    />

    <textarea
      rows={5}
      placeholder="Tell us about your project..."
      className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-white/30"
    ></textarea>

    <button
      type="button"
      onClick={() =>
        window.open("https://wa.me/917781809148", "_blank")
      }
      className="w-full py-4 bg-white text-black rounded-3xl font-semibold hover:scale-[1.02] transition-all duration-300"
    >
      Submit Inquiry
    </button>

  </form>

</div>

    <div className="space-y-4 text-lg">
<p>
  📧 Email:{" "}
  <a
    href="mailto:rabbulk159@gmail.com"
    className="text-blue-400 hover:underline"
  >
    rabbulk159@gmail.com
  </a>
</p>
      <p>
  📸 Instagram:{" "}
  <a
    href="https://www.instagram.com/growthforge.inn?igsh=MWM3ejVzOTg4dXJsOQ=="
    target="_blank"
    className="text-pink-400 hover:underline"
  >
    @growthforge.nn
  </a>  
</p>
    <p>
  📱 WhatsApp:{" "}
  <a
    href="https://wa.me/917781809148"
    target="_blank"
    rel="noopener noreferrer"
    className="text-green-400 hover:underline"
  >
    +91 7781809148
  </a>
</p>


    </div>

    <div className="mt-10">
      <a
        href="https://wa.me/917781809148"
        target="_blank"
        className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-105 transition inline-block"
      >
        Start A Project
      </a>
    </div>

  </div>

</section>
{/* Footer */}
<footer className="border-t border-white/10 py-10 px-6">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

    <div>
      <h3 className="text-xl font-bold">Growthforge</h3>
      <p className="text-gray-400 text-sm">
        Premium Video Editing & Content Growth Agency
      </p>
    </div>

    <div className="text-gray-400 text-sm">
      © 2026 Growthforge. All rights reserved.
    </div>

  </div>
</footer>
    </main>
  );
}