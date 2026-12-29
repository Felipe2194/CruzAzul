import React from 'react';
import { getEstadoMeta, type EstadoDato } from '../data/sanatorio';

interface StatusBadgeProps {
  estado: EstadoDato;
  customLabel?: string;
  size?: 'xs' | 'sm';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  estado,
  customLabel,
  size = 'xs',
}) => {
  const meta = getEstadoMeta(estado);
  const paddingClass = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap ${paddingClass} ${meta.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${meta.dotClass}`} aria-hidden="true" />
      {customLabel ?? meta.label}
    </span>
  );
};
