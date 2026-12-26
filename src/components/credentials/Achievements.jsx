import { achievementsData } from "../../data/aboutData";
import { SiCodeforces, SiLeetcode, SiCodechef } from "react-icons/si";

const platformIcon = {
  Codeforces: <SiCodeforces size={18} className="text-red-500" />,
  LeetCode: <SiLeetcode size={18} className="text-orange-400" />,
  CodeChef: <SiCodechef size={18} className="text-amber-700 dark:text-amber-500" />,
};

const Achievements = () => {
  return (
    <div className="mt-12 text-left mb-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          Competitive Programming
        </h3>
        <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
          800+ DSA problems solved across platforms
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {achievementsData.map((item, index) => (
          <div
            key={index}
            className="bg-slate-50 dark:bg-neutral-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700 flex-shrink-0">
                  {platformIcon[item.platform]}
                </div>
                <h4 className="text-sm md:text-base font-bold text-gray-900 dark:text-white leading-tight">
                  {item.platform}
                </h4>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                {item.badge}
              </span>
            </div>
            <ul className="flex flex-col gap-0.5">
              {item.stats.map((stat, i) => (
                <li key={i} className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-snug">
                  {stat}
                </li>
              ))}
            </ul>
            {item.profileUrl ? (
              <a
                href={item.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs md:text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline w-fit mt-auto pt-1"
              >
                View profile
              </a>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
