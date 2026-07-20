import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  const stats = [
    { label: "Active Writers", value: "10K+" },
    { label: "Articles Published", value: "500K+" },
    { label: "Monthly Readers", value: "2M+" },
    { label: "Global Communities", value: "120+" },
  ];

  const values = [
    {
      title: "Authentic Expression",
      description: "We give creators total freedom to tell stories in their unique voice without algorithmic restrictions.",
      icon: "✍️",
    },
    {
      title: "Community First",
      description: "Building meaningful connections between writers and readers through focused discussions and feedback.",
      icon: "🤝",
    },
    {
      title: "Quality & Clarity",
      description: "Prioritizing clean layout, typography, and distraction-free reading environments above everything else.",
      icon: "✨",
    },
  ];

  const team = [
    {
      name: "Alex Morgan",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
      bio: "Former tech editor with a passion for digital storytelling and open-web platforms.",
    },
    {
      name: "David Chen",
      role: "Head of Product",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
      bio: "Passionate about building intuitive interfaces and seamless creator tools.",
    },
    {
      name: "Sarah Jenkins",
      role: "Lead Community Manager",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
      bio: "Connecting creators across continents and championing diverse editorial voices.",
    },
  ];

  return (
    <div className="bg-white text-slate-800">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 py-24 text-white sm:py-32">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 rounded-full border border-indigo-800/50 mb-6">
            Our Mission
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Empowering voices to share stories that shape the future.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            We are building a modern space for thinkers, developers, and creators to publish ideas, grow their audience, and foster genuine conversations.
          </p>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="border-b border-slate-100 bg-slate-50/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="p-4">
                <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600">{stat.value}</p>
                <p className="text-sm font-medium text-slate-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Story Section */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative h-[380px] sm:h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                alt="Team collaborating"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-snug">
                Started as a simple dream to rethink how content is consumed.
              </h2>
              <p className="mt-6 text-slate-600 leading-relaxed">
                What began as a weekend project between friends has grown into a thriving ecosystem for writers and readers worldwide. We believed web publishing had become too crowded with intrusive pop-ups and paywalls, so we built something better.
              </p>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Our platform combines clean markdown editors, seamless backend infrastructure, and fast global delivery to let writers focus on what they do best: writing.
              </p>
              <div className="mt-8">
                <Link
                  href="/create-blog"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md transition-colors text-sm"
                >
                  Start Writing With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900">What Drives Us Every Day</h2>
            <p className="mt-3 text-slate-500">
              Our core principles guide how we build features and support our global community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{val.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{val.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Meet the Team</h2>
            <p className="mt-3 text-slate-500">
              The minds working behind the scenes to power your publishing experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow text-center p-6 flex flex-col items-center"
              >
                <div className="relative w-32 h-32 rounded-full overflow-hidden mb-5 border-4 border-slate-50 shadow-inner">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                <p className="text-indigo-600 font-medium text-xs uppercase tracking-wide mt-0.5 mb-3">
                  {member.role}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action */}
      <section className="bg-slate-900 py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Ready to share your story?</h2>
          <p className="mt-3 text-slate-400">
            Join thousands of writers and developers publishing their ideas every single day.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/create-blog"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Get Started
            </Link>
            <Link
              href="/blogs"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition"
            >
              Explore Blogs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}