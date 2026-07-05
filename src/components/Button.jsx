const Button = ({
  text,
  variant = "primary",
  onClick,
  href,
  download = false,
  target,
  rel,
  type = "button",
}) => {
  const baseClasses =
    "rounded-xl px-6 py-3 font-semibold transition-all duration-300 transform hover:-translate-y-1";

  const variants = {
    primary:
      "bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:shadow-xl",

    secondary:
      "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-slate-800",
  };

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        className={`${baseClasses} ${variants[variant]} inline-block`}
      >
        {text}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]}`}
    >
      {text}
    </button>
  );
};

export default Button;