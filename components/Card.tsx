import clsx from "clsx";
import React from "react";

export const CardBody = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={clsx(["bg-white p-10 rounded-xl shadow-md", className])}>
      {children}
    </div>
  );
};
