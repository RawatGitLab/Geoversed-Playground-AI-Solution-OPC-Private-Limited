import React from 'react';
import { FeaturedWorkItem } from '../../types';
import { FeaturedWorkCard } from './FeaturedWorkCard';

interface FeaturedWork3DShowcaseProps {
  items: FeaturedWorkItem[];
}

export const FeaturedWork3DShowcase: React.FC<FeaturedWork3DShowcaseProps> = ({ items }) => {
  return (
    <div
      className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch"
      aria-label="Notable Initiatives and Deployments"
    >
      {items.map((item, idx) => (
        <FeaturedWorkCard
          key={item.id}
          item={item}
          index={idx}
        />
      ))}
    </div>
  );
};
