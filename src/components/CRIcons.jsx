import React from "react";

const EldoradoIcon = ({ size = 28, color = "currentColor" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Prédio principal */}
      <path
        d="M14 56V14C14 10.7 16.7 8 20 8H44C47.3 8 50 10.7 50 14V56H14Z"
        stroke={color}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Topo industrial */}
      <path
        d="M22 8V4H30V8"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M36 8V4H44V8"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Chaminé / vapor */}
      <path
        d="M24 4C22 2.5 22 1.5 24 0.5"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M40 4C38 2.5 38 1.5 40 0.5"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Linhas verdes laterais do prédio */}
      <path
        d="M21 18V50"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M26 18V50"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M38 18V50"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M43 18V50"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Símbolo central estilizado */}
      <path
        d="M32 22C25.5 22 22 27 22 32C22 38 26.5 42 32 42C37.5 42 42 38 42 32"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      <path
        d="M32 42L42 52"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      <path
        d="M42 24C45 27 46 30 46 34"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default EldoradoIcon;