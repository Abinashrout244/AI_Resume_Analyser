import Image from "next/image";
import { Search, Upload } from "lucide-react";
const cards = [
  {
    company: "CodeNest",
    role: "Frontend Developer",
    score: "95/100",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
  },
  {
    company: "LoopStack",
    role: "UI/UX Designer",
    score: "89/100",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    company: "ByteBase",
    role: "Backend Engineer",
    score: "92/100",
    avatar:
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400",
  },
  {
    company: "LaunchForge",
    role: "Product Manager",
    score: "87/100",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
  },
  {
    company: "SynthLayer",
    role: "AI Engineer",
    score: "91/100",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
  },
  {
    company: "CloudVera",
    role: "DevOps Specialist",
    score: "90/100",
    avatar:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=400",
  },
];

const Card = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="group bg-white rounded-3xl p-6 shadow-lg border border-white/60 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl"
        >
          {/* Top */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {card.company}
              </h2>
              <p className="text-gray-500 text-sm">{card.role}</p>
            </div>

            {/* Score Circle */}
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-[4px]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-sm font-bold text-gray-800">
                  {card.score}
                </div>
              </div>
            </div>
          </div>

          {/* Resume Preview */}
          <div className="bg-gradient-to-br from-[#f8f6ff] to-[#fff0f8] rounded-2xl p-5 border border-purple-100">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src={card.avatar}
                  alt={card.company}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />

                <div>
                  <h3 className="font-semibold text-gray-900">John Smith</h3>
                  <p className="text-sm text-gray-500">Senior Developer</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="h-2 rounded-full bg-gray-200 w-full" />
                <div className="h-2 rounded-full bg-gray-200 w-5/6" />
                <div className="h-2 rounded-full bg-gray-200 w-4/6" />
                <div className="h-2 rounded-full bg-gray-200 w-3/6" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="bg-[#f7f7fb] rounded-lg h-14" />
                <div className="bg-[#f7f7fb] rounded-lg h-14" />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-green-600 font-medium">
              ATS Optimized
            </span>

            <button className="text-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-xl hover:opacity-90 transition">
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
