import type { ReactNode } from "react";
import type React from "react";

interface PageLayoutProps extends React.PropsWithChildren {
    pageTitle: string
    actions?: ReactNode
}

export default function PageLayout({ pageTitle, children, actions }: PageLayoutProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">{pageTitle}</h1>
        {actions}
      </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
          {children}
        </div>
    </div>
  );
}