import React from 'react';

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  action,
}) => {
  return (
    <div className="mb-7 flex flex-col gap-4 border-b border-cruz-200 pb-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold leading-tight text-cruz-950 sm:text-[36px]">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 text-base leading-relaxed text-slate-700">
            {description}
          </p>
        )}
      </div>
      {action && <div className="w-full shrink-0 lg:w-[320px]">{action}</div>}
    </div>
  );
};
