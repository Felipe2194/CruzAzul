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
      className={`inline-flex shrink-0 items-center rounded border px-2 py-0.5 text-xs font-bold whitespace-nowrap ${meta.badgeClass}`}
    >
      {customLabel ?? meta.label}
    </span>
  );
};
