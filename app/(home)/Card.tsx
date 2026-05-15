import Image from "next/image";
import { resumes } from "../../constants/index";

const Card = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {resumes.map((card) => (
        <div
          key={card.id}
          className="group bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl"
        >
          {/* Top Section */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {card.companyName}
              </h2>

              <p className="text-gray-500 mt-1 text-sm">{card.jobTitle}</p>
            </div>

            {/* Overall Score */}
            <div className="relative w-20 h-20 shrink-0">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-[4px]">
                <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-gray-900">
                    {card.feedback.overallScore}
                  </span>

                  <span className="text-[10px] text-gray-500">Score</span>
                </div>
              </div>
            </div>
          </div>

          {/* Resume Preview */}
          <div className="bg-linear-to-br from-[#f8f6ff] to-[#fff0f8] rounded-2xl p-4 border border-purple-100">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={card.imagePath}
                alt={card.companyName || "Company"}
                width={500}
                height={300}
                className="w-full h-72 object-cover object-top"
              />

              {/* <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Resume Analysis
                    </h3>

                    <p className="text-sm text-gray-500">
                      ATS Performance Report
                    </p>
                  </div>

                  <a
                    href={card.resumePath}
                    target="_blank"
                    className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium"
                  >
                    View PDF
                  </a>
                </div>

          
                 <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#f7f7fb] rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">ATS</p>
                    <h4 className="font-bold text-gray-900">
                      {card.feedback.ATS.score}%
                    </h4>
                  </div>

                  <div className="bg-[#f7f7fb] rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Tone</p>
                    <h4 className="font-bold text-gray-900">
                      {card.feedback.toneAndStyle.score}%
                    </h4>
                  </div>

                  <div className="bg-[#f7f7fb] rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Content</p>
                    <h4 className="font-bold text-gray-900">
                      {card.feedback.content.score}%
                    </h4>
                  </div>

                  <div className="bg-[#f7f7fb] rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Skills</p>
                    <h4 className="font-bold text-gray-900">
                      {card.feedback.skills.score}%
                    </h4>
                  </div>
                </div> 
              </div> */}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600">
                ATS Optimized
              </p>

              <p className="text-xs text-gray-500 mt-1">
                Structure Score: {card.feedback.structure.score}%
              </p>
            </div>

            <button className="text-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition font-medium">
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
