import React from 'react';

interface SectionLabelProps {
  index?: string;
  label: string;
  tone?: 'dark' | 'light';
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  index,
  label,
  tone = 'dark',
}) => {
  const isLight = tone === 'light';
  return (
    <p
      className={`eyebrow flex items-center gap-3 ${
        isLight ? 'text-ink/55' : 'text-bone/55'
      }`}
    >
      {index && (
        <span className={isLight ? 'text-[#2364D8] font-semibold' : 'text-[#16BDEB]'}>
          {index}
        </span>
      )}
      <span className={`h-px w-8 ${isLight ? 'bg-ink/25' : 'bg-bone/25'}`} />
      <span>{label}</span>
    </p>
  );
};
