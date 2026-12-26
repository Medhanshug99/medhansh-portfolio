import { FiFileText, FiArrowDown } from "react-icons/fi";
import { HeroButton } from "./HeroBtn";
import { SocialLinks } from "../../data/socialLinks";
import { GrLocation } from "react-icons/gr";
import { Tooltip } from "react-tooltip";
import ResumeDialog from "./ResumeDialog";

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-24 md:pt-28 pb-10 px-4 md:px-8 text-gray-800 dark:text-gray-200"
    >
      <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8">
        {/* Left column: Intro text, highlights, location, socials, buttons */}
        <div className="flex-1 text-start">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
            Hey, I'm Medhansh. I build backends and full-stack apps.
          </h1>
          <p className="mt-4 text-base md:text-[17px] text-gray-700 dark:text-gray-300 leading-relaxed">
            From document parsing pipelines to real-time meeting tools, I like
            building things that hold up outside a demo. CSE student at IIIT
            Ranchi, graduating 2028, looking for Full Stack, SWE and ML
            internships.
          </p>

          {/* Three highlights */}
          <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-gray-700 dark:text-gray-300">
            <li>
              <a
                href="https://github.com/typescript-eslint/typescript-eslint/pull/12930"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Merged PR in typescript-eslint
              </a>
            </li>
            <li className="text-gray-400 dark:text-gray-600" aria-hidden="true">•</li>
            <li>Flipkart GRiD 8.0 National Semi-Finalist</li>
            <li className="text-gray-400 dark:text-gray-600" aria-hidden="true">•</li>
            <li>800+ DSA problems solved</li>
          </ul>

          {/* Location and Socials */}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm md:text-base">
            <span className="flex items-center text-gray-700 dark:text-gray-400">
              <GrLocation className="w-4 h-4 mr-1.5" />
              Ranchi, India.
            </span>

            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
              {SocialLinks.map((social) => (
                <a
                  key={social.label}
                  className={`flex items-center text-xl transition-colors duration-200 ${social.hoverColor}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tooltip-id="social-tooltip"
                  data-tooltip-content={social.label}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* View projects and Resume buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            <HeroButton
              link="#projects"
              variant="primary"
              icon={<FiArrowDown />}
              title="View projects"
            />
            <ResumeDialog>
              <HeroButton
                icon={<FiFileText />}
                title="Resume"
              />
            </ResumeDialog>
          </div>
        </div>

        {/* Right column: Avatar */}
        <div className="relative w-fit shrink-0 self-start md:self-center">
          <img
            className="dark:hidden w-32 h-32 md:w-44 md:h-44 rounded-full object-cover bg-sky-100 border border-slate-200"
            src="/hero-light.webp"
            alt="Medhansh Poojari"
          />
          <img
            className="hidden dark:block w-32 h-32 md:w-44 md:h-44 rounded-full object-cover bg-neutral-900 border border-neutral-800"
            src="/hero-dark.webp"
            alt="Medhansh Poojari"
          />
          <span
            data-tooltip-id="status"
            data-tooltip-content="Open to SDE and ML internships"
            className="absolute right-2 bottom-2 md:right-3 md:bottom-3 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-black bg-emerald-500"
          />
          <Tooltip
            id="status"
            place="bottom"
            className="!px-2.5 !py-1 !text-sm !rounded-lg !dark:bg-white !dark:text-black !max-w-48 z-50"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
