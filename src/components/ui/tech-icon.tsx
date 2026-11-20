"use client";

import React from "react";

export type TechName =
  | "typescript"
  | "python"
  | "docker"
  | "postgres"
  | "duckdb"
  | "dbt"
  | "kafka"
  | "spark"
  | "tailwind"
  | "nextjs"
  | "clickhouse"
  | "airbyte"
  | "airflow"
  | "mongodb"
  | "sqlserver"
  | "powerbi"
  | "sql"
  | "pandera"
  | "sqlalchemy"
  | "architecture"
  | "code"
  | "database";

interface TechIconProps {
  name: TechName;
  className?: string;
  size?: number;
}

export function TechIcon({ name, className = "", size = 18 }: TechIconProps) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    className: `shrink-0 transition-transform duration-200 ${className}`,
  };

  switch (name) {
    case "typescript":
      return (
        <svg {...commonProps} fill="none">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path d="M12 17.5H9.8V11.2H7.6V9.4H14.2V11.2H12V17.5Z" fill="#FFFFFF" />
          <path
            d="M14.6 15.8C15.1 16.3 15.9 16.6 16.7 16.6C17.7 16.6 18.2 16.1 18.2 15.4C18.2 14.8 17.8 14.4 16.5 13.9C14.8 13.2 13.8 12.5 13.8 11.2C13.8 9.7 15 8.7 16.7 8.7C17.7 8.7 18.5 9 19.1 9.6L18.1 11C17.7 10.6 17.2 10.3 16.6 10.3C16 10.3 15.6 10.6 15.6 11.1C15.6 11.6 15.9 11.9 17.2 12.4C19 13.1 19.9 13.9 19.9 15.3C19.9 16.9 18.6 18 16.6 18C15.3 18 14.3 17.5 13.5 16.7L14.6 15.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "python":
      return (
        <svg {...commonProps} fill="none">
          <path
            d="M11.92 2C8.75 2 8.94 3.38 8.94 3.38L8.95 4.81H12.06V5.33H5.21C5.21 5.33 2 4.97 2 9.57C2 14.17 4.81 13.97 4.81 13.97L6.2 13.97V12.02C6.2 12.02 6.07 9.77 8.38 9.77H11.72C11.72 9.77 13.78 9.65 13.78 7.67V4.31C13.78 4.31 14.07 2 11.92 2ZM9.94 3.33C10.42 3.33 10.81 3.72 10.81 4.2C10.81 4.68 10.42 5.07 9.94 5.07C9.46 5.07 9.07 4.68 9.07 4.2C9.07 3.72 9.46 3.33 9.94 3.33Z"
            fill="#3776AB"
          />
          <path
            d="M12.08 22C15.25 22 15.06 20.62 15.06 20.62L15.05 19.19H11.94V18.67H18.79C18.79 18.67 22 19.03 22 14.43C22 9.83 19.19 10.03 19.19 10.03L17.8 10.03V11.98C17.8 11.98 17.93 14.23 15.62 14.23H12.28C12.28 14.23 10.22 14.35 10.22 16.33V21.69C10.22 21.69 9.93 22 12.08 22ZM14.06 20.67C13.58 20.67 13.19 20.28 13.19 19.8C13.19 19.32 13.58 18.93 14.06 18.93C14.54 18.93 14.93 19.32 14.93 19.8C14.93 20.28 14.54 20.67 14.06 20.67Z"
            fill="#FFD438"
          />
        </svg>
      );

    case "docker":
      return (
        <svg {...commonProps} fill="none">
          <path
            d="M22 11.2C21.4 11 20.2 10.8 19.3 11.4C18.6 11 17.5 10.8 16.6 11.2L16.2 11.4C15.6 10.4 14.5 9.8 13.2 9.8H4.6C3.7 9.8 3 10.5 3 11.4C3 15.4 6.2 18.6 10.2 18.6C15.5 18.6 19.8 14.8 20.4 13.2C21.4 13.2 22.3 12.3 22.5 11.6L22 11.2Z"
            fill="#2496ED"
          />
          <rect
            x="4.5"
            y="10.2"
            width="2.2"
            height="2.2"
            rx="0.3"
            fill="#2496ED"
            stroke="#ffffff"
            strokeWidth="0.5"
          />
          <rect
            x="7.1"
            y="10.2"
            width="2.2"
            height="2.2"
            rx="0.3"
            fill="#2496ED"
            stroke="#ffffff"
            strokeWidth="0.5"
          />
          <rect
            x="9.7"
            y="10.2"
            width="2.2"
            height="2.2"
            rx="0.3"
            fill="#2496ED"
            stroke="#ffffff"
            strokeWidth="0.5"
          />
          <rect
            x="7.1"
            y="7.6"
            width="2.2"
            height="2.2"
            rx="0.3"
            fill="#2496ED"
            stroke="#ffffff"
            strokeWidth="0.5"
          />
          <rect
            x="9.7"
            y="7.6"
            width="2.2"
            height="2.2"
            rx="0.3"
            fill="#2496ED"
            stroke="#ffffff"
            strokeWidth="0.5"
          />
          <rect
            x="12.3"
            y="10.2"
            width="2.2"
            height="2.2"
            rx="0.3"
            fill="#2496ED"
            stroke="#ffffff"
            strokeWidth="0.5"
          />
          <rect
            x="12.3"
            y="7.6"
            width="2.2"
            height="2.2"
            rx="0.3"
            fill="#2496ED"
            stroke="#ffffff"
            strokeWidth="0.5"
          />
          <circle cx="6.5" cy="14.8" r="0.6" fill="#ffffff" />
        </svg>
      );

    case "postgres":
      return (
        <svg {...commonProps} fill="none">
          <path
            d="M12 2C7.5 2 4 5.3 4 9.5C4 13.3 6.9 16.5 10.7 16.9V21.5L13.8 19.2C17.9 18.5 21 14.8 21 10.4C21 5.8 17 2 12 2Z"
            fill="#336791"
          />
          <path
            d="M15.5 8.5C15.5 8.5 14.2 7 11.5 7C8.8 7 7.5 9 7.5 11C7.5 13.8 9.5 14.5 11.5 14.5C13.5 14.5 14.8 13.5 15.5 12"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="10" cy="10" r="1.1" fill="#FFFFFF" />
        </svg>
      );

    case "duckdb":
      return (
        <svg {...commonProps} fill="none">
          {/* Corpo/Cabeça do Pato em Amarelo Oficial */}
          <circle cx="12" cy="12" r="10.5" fill="#FFF000" />
          {/* Óculos de Sol Pretos da Marca */}
          <rect x="6.2" y="8.2" width="5.2" height="4.6" rx="1.5" fill="#18181B" />
          <rect x="12.6" y="8.2" width="5.2" height="4.6" rx="1.5" fill="#18181B" />
          <rect x="11.2" y="9.6" width="1.6" height="1.4" fill="#18181B" />
          <rect x="4.2" y="9.6" width="2.4" height="1.2" fill="#18181B" />
          {/* Brilho dos Óculos */}
          <path d="M7.8 9.4L9.4 11" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
          <path d="M14.2 9.4L15.8 11" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
          {/* Bico Laranja */}
          <path
            d="M9.8 14.2C9.8 14.2 11 17 13.8 17C16.2 17 17.2 15.2 17.2 15.2C17.2 15.2 14.5 14.6 12.2 14.6C11 14.6 9.8 14.2 9.8 14.2Z"
            fill="#FF8A00"
          />
        </svg>
      );

    case "dbt":
      return (
        <svg {...commonProps} fill="none">
          <path d="M12 2.5L3.5 7.5V16.5L12 21.5L20.5 16.5V7.5L12 2.5Z" fill="#FF694B" />
          <path
            d="M12 2.5V12M12 12L20.5 7.5M12 12L3.5 7.5M12 12V21.5"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="1.2" fill="#FF694B" />
        </svg>
      );

    case "kafka":
      return (
        <svg
          {...commonProps}
          fill="none"
          className={`shrink-0 text-zinc-900 dark:text-white ${className}`}
        >
          <circle cx="6.5" cy="12" r="3.2" fill="currentColor" />
          <circle cx="17.5" cy="5.5" r="3.2" fill="currentColor" />
          <circle cx="17.5" cy="18.5" r="3.2" fill="currentColor" />
          <path
            d="M9.5 10.5L14.5 7M9.5 13.5L14.5 17"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "spark":
      return (
        <svg {...commonProps} fill="none">
          <path
            d="M13.5 2C13.5 2 11.5 5.5 12 7.5C12.5 9.5 14 10 14 10C14 10 16.5 7.5 16 5.5C18.5 7.5 19.5 10.5 19 13.5C18.5 16.5 16 19 13 21C16 19 16.5 16 15.5 14.5C14.5 13 13 13 13 13C13 13 13.5 15.5 12 17C10.5 18.5 8.5 18 7.5 16.5C6.5 15 6.5 13 7.5 11C8.5 9 10.5 8 11.5 6C12.5 4 13.5 2 13.5 2Z"
            fill="#E25A1C"
          />
          <path
            d="M11.2 13.5C11.2 13.5 12 15 11.5 16.5C11 17.5 9.5 18 8.8 17C8.2 16 8.5 14.8 9.2 14C9.8 13.2 11.2 13.5 11.2 13.5Z"
            fill="#FF8A00"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg {...commonProps} fill="none">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5 0.76 0.19 1.31 0.74 1.91 1.35C13.39 10.83 14.61 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-0.76-0.19-1.31-0.74-1.91-1.35C15.61 7.17 14.39 6 12 6zm-7 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5 0.76 0.19 1.31 0.74 1.91 1.35C6.39 16.83 7.61 18 10 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-0.76-0.19-1.31-0.74-1.91-1.35C8.61 13.17 7.39 12 5 12z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg {...commonProps} fill="none">
          <circle cx="12" cy="12" r="10" fill="#000000" className="dark:fill-white" />
          <path
            d="M15.5 8V16M8.5 8V16L15.2 8.2"
            stroke="#FFFFFF"
            className="dark:stroke-black"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "clickhouse":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="11" width="2.5" height="7" rx="0.5" fill="#FA4F00" />
          <rect x="7" y="7" width="2.5" height="11" rx="0.5" fill="#FA4F00" />
          <rect x="11" y="4" width="2.5" height="14" rx="0.5" fill="#FA4F00" />
          <rect x="15" y="8" width="2.5" height="10" rx="0.5" fill="#FFC800" />
          <rect x="19" y="12" width="2.5" height="6" rx="0.5" fill="#FFC800" />
        </svg>
      );

    case "airbyte":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none" stroke="#685FFF" strokeWidth="2">
          <path
            d="M16 3H21V8M8 21H3V16M21 3L14 10M3 21L10 14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "airflow":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none">
          <path d="M12 12C12 7.5 14.5 3.5 18 2.5C17 6.5 15 9.5 12 12Z" fill="#017CEE" />
          <path d="M12 12C16.5 12 20.5 14.5 21.5 18C17.5 17 14.5 15 12 12Z" fill="#00ADEE" />
          <path d="M12 12C12 16.5 9.5 20.5 6 21.5C7 17.5 9 14.5 12 12Z" fill="#E43921" />
          <path d="M12 12C7.5 12 3.5 9.5 2.5 6C6.5 7 9.5 9 12 12Z" fill="#00C7B7" />
          <circle cx="12" cy="12" r="2" fill="#18181B" className="dark:fill-white" />
        </svg>
      );

    case "mongodb":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none">
          <path
            d="M12.5 2.2C12.5 2.2 17.5 6.8 17.5 12.6C17.5 16.8 14.9 19.6 12.9 20.7V22H11.6V20.7C9.4 19.6 6.8 16.7 6.8 12.6C6.8 6.8 12 2.2 12.5 2.2Z"
            fill="#10AA50"
          />
          <path d="M12.2 4.5V20.5" stroke="#B8E986" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case "sqlserver":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="#CC2927" />
          <path
            d="M4.5 5.5V10.5C4.5 12.05 7.86 13.3 12 13.3C16.14 13.3 19.5 12.05 19.5 10.5V5.5"
            fill="#A91D22"
          />
          <path
            d="M4.5 10.5V15.5C4.5 17.05 7.86 18.3 12 18.3C16.14 18.3 19.5 17.05 19.5 15.5V10.5"
            fill="#CC2927"
          />
          <path
            d="M4.5 15.5V18.5C4.5 20.05 7.86 21.3 12 21.3C16.14 21.3 19.5 20.05 19.5 18.5V15.5"
            fill="#8F161A"
          />
          <ellipse
            cx="12"
            cy="5.5"
            rx="7.5"
            ry="2.8"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
        </svg>
      );

    case "powerbi":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none">
          <rect x="4" y="13" width="4" height="8" rx="1" fill="#E6AD10" />
          <rect x="10" y="9" width="4" height="12" rx="1" fill="#F2C811" />
          <rect x="16" y="4" width="4" height="17" rx="1" fill="#FFE052" />
        </svg>
      );

    case "sql":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" strokeWidth="1.8">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5V12C4.5 13.55 7.86 14.8 12 14.8C16.14 14.8 19.5 13.55 19.5 12V5.5" />
          <path d="M4.5 12V18.5C4.5 20.05 7.86 21.3 12 21.3C16.14 21.3 19.5 20.05 19.5 18.5V12" />
        </svg>
      );

    case "pandera":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2.5L4.5 5.8V11.8C4.5 16.5 7.7 20.6 12 21.8C16.3 20.6 19.5 16.5 19.5 11.8V5.8L12 2.5Z"
            fill="#10B981"
            fillOpacity="0.18"
            stroke="#10B981"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9 12.2L11.2 14.4L15.4 9.8"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "sqlalchemy":
      return (
        <svg {...commonProps} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="7" height="6" rx="1.5" stroke="#D92B2B" strokeWidth="1.8" />
          <rect x="14" y="14" width="7" height="6" rx="1.5" stroke="#D92B2B" strokeWidth="1.8" />
          <path
            d="M10 7H15C16.66 7 18 8.34 18 10V14"
            stroke="#9CA3AF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="6.5" cy="17" r="2.2" fill="#D92B2B" />
          <path d="M6.5 10V14.8" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "architecture":
      return (
        <svg
          {...commonProps}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <path d="M10 6.5H14M17.5 10V14M14 17.5H10M6.5 14V10" strokeDasharray="2 2" />
        </svg>
      );

    case "code":
      return (
        <svg
          {...commonProps}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <polyline points="16 18 22 12 16 6" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8 6 2 12 8 18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "database":
    default:
      return (
        <svg
          {...commonProps}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12C21 13.66 16.97 15 12 15C7.03 15 3 13.66 3 12" />
          <path d="M3 5V19C3 20.66 7.03 22 12 22C16.97 22 21 20.66 21 19V5" />
        </svg>
      );
  }
}

/**
 * CategoryIconContainer (Estilo "What I Do" do Lightswind)
 * Moldura arredondada com aura em gradiente de fundo suave
 */
export function CategoryIconContainer({
  children,
  className = "",
  glowColor = "from-blue-500/25 to-indigo-500/25",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  return (
    <div className={`relative group w-fit ${className}`}>
      {/* Aura suave translúcida em gradiente */}
      <div
        className={`absolute -inset-1.5 rounded-3xl bg-gradient-to-tr ${glowColor} blur-md opacity-60 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none`}
      />
      {/* Moldura física sólida */}
      <div className="relative flex items-center justify-center rounded-2xl border border-zinc-200/90 dark:border-white/[0.12] bg-white/90 dark:bg-zinc-900/90 p-3.5 shadow-sm text-zinc-800 dark:text-zinc-100 backdrop-blur-md">
        {children}
      </div>
    </div>
  );
}
