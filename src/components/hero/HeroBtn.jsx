// HERO BUTTON
export const HeroButton = ({ link, target, icon, title, onClick, variant = "secondary" }) => {
  const base =
    "px-4 py-2 flex justify-center items-center gap-2 text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer";
  const styles =
    variant === "primary"
      ? "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
      : "border border-slate-300 dark:border-neutral-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-neutral-900";
  const className = `${base} ${styles}`;

  if (onClick || !link) {
    return (
      <button onClick={onClick} className={className}>
        {icon}
        {title}
      </button>
    );
  }

  return (
    <a
      href={link}
      target={target}
      className={className}
    >
      {icon}
      {title}
    </a>
  );
};
