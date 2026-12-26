import { educationData } from "../../data/aboutData";

const Education = () => {
  return (
    <div className="mt-12 text-left">
      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Education
      </h3>
      <div className="flex flex-col gap-3.5">
        {educationData.map((item, index) => (
          <div
            key={index}
            className="border-l-2 border-slate-300 dark:border-slate-700 pl-3.5 py-0.5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <h4 className="text-base md:text-lg font-bold text-gray-900 dark:text-white">
                {item.degree}
              </h4>
              <span className="text-xs md:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {item.gpa}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 text-xs md:text-sm text-slate-600 dark:text-slate-400 font-medium">
              <span>{item.institution}</span>
              <span className="text-slate-400">•</span>
              <span>{item.period}</span>
            </div>
            {item.coursework && (
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                {item.coursework}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
