const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-2xl

        dark:border-slate-700
        dark:bg-slate-800
        dark:shadow-slate-900/30

        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;