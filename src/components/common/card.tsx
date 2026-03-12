import React from "react";

interface CardProps {
  title: string;
  description?: string;
  items?: (string | React.ReactNode)[];
  icon?: string | React.ReactNode;
  isDark?: boolean;
  highlightColor?: string;
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  items,
  icon,
  isDark = false,
  highlightColor = "bg-amz-orange",
}) => {
  const renderIcon = () => {
    if (!icon) return null;
    if (typeof icon === "string") {
      return <img src={icon} alt="" className="w-10 h-10 object-contain" />;
    }
    return icon;
  };

  return (
    <div
      className={`rounded-2xl p-8 transition-shadow duration-300 flex flex-col gap-4 ${
        isDark
          ? "min-h-48 border border-white/5 bg-linear-to-r from-[#1B1B1B] to-[#202020] shadow-[0_12px_30px_rgba(0,0,0,0.2)]"
          : "bg-white border border-gray-100 shadow-sm hover:shadow-md"
      }`}>
      <div className="flex items-start justify-between gap-3">
        {/* Dynamic Title */}
        <div>
          <h3
            className={`font-bold leading-tight mb-4 ${isDark ? "text-amz-orange text-2xl" : "text-amz-orange text-xl"}`}>
            {title}
          </h3>
          <div
            className={`w-1 ${highlightColor} h-12 rounded-full ${isDark ? "opacity-50" : "opacity-30"}`}></div>
        </div>
        {icon ? <div className="shrink-0">{renderIcon()}</div> : null}
      </div>

      {description ? (
        <p
          className={`font-medium leading-relaxed ${isDark ? "text-gray-100 text-xl" : "text-amz-dark text-lg"}`}>
          {description}
        </p>
      ) : null}

      {items && items.length > 0 ? (
        <ul
          className={`space-y-2 font-medium leading-relaxed ${isDark ? "text-gray-100 text-lg" : "text-amz-dark text-base"}`}>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default Card;
