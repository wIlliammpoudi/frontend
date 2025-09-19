import type React from "react";
import type { ReactNode } from "react";
import Empty from "./ui/empty";

interface EmptyDataProps extends React.PropsWithChildren{
    title: string
    actions?: ReactNode;
}

export  const EmptyData = ({ title, actions }: EmptyDataProps) => {
  return (
    <div className="flex flex-col gap-4 mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        {actions}
      </div>
        <Empty />
      </div>
  );
}