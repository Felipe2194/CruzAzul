import React from 'react';
import { getEstadoMeta, type EstadoDato } from '../data/sanatorio';

interface StatusBadgeProps {
  estado: EstadoDato;
  customLabel?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  estado,
  customLabel,
}) => {
  const meta = getEstadoMeta(estado);

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${meta.badgeClass}`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${meta.dotClass}`}
        aria-hidden="true"
      />
      {customLabel ?? meta.label}
    </span>
  );
};
