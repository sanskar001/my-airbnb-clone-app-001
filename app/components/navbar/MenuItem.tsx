"use client";

import React, { FC } from "react";

interface MenuItemProps {
  onClick: () => void;
  label: string;
  danger?: boolean;
}

const MenuItem: FC<MenuItemProps> = ({ onClick, label, danger }) => {
  return (
    <div
      onClick={onClick}
      className={`px-4 py-3 hover:bg-neutral-100 transition font-semibold ${
        danger ? "text-rose-500" : ""
      }`}
    >
      {label}
    </div>
  );
};

export default MenuItem;
