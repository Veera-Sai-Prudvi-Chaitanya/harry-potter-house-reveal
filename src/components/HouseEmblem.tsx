import { House } from '@/types/game';
import gryffindorLogo from '@/assets/gryffindor-new.jpg';
import slytherinLogo from '@/assets/slytherin-new.jpg';
import hufflepuffLogo from '@/assets/hufflepuff-new.jpg';
import ravenclawLogo from '@/assets/ravenclaw-new.jpg';

interface HouseEmblemProps {
  house: House;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  sm: 'w-12 h-12',
  md: 'w-24 h-24',
  lg: 'w-36 h-36',
  xl: 'w-48 h-48',
};

const houseImages: Record<House, string> = {
  gryffindor: gryffindorLogo,
  slytherin: slytherinLogo,
  hufflepuff: hufflepuffLogo,
  ravenclaw: ravenclawLogo,
};

export function HouseEmblem({ house, size = 'md', className = '' }: HouseEmblemProps) {
  const sizeClass = sizeClasses[size];

  return (
    <img
      src={houseImages[house]}
      alt={`${house} house emblem`}
      className={`${sizeClass} ${className} rounded-full object-cover border-2 border-primary/50 shadow-lg`}
    />
  );
}
