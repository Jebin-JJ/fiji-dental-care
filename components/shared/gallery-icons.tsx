import * as React from 'react';
import { Utensils, Palette, ScanFace, Ruler, ShieldCheck, Smile } from 'lucide-react';
import {
  ImplantIcon,
  CrownIcon,
  SparkleToothIcon,
  ToothIcon,
} from '@/components/home/dental-icons';
import type { GalleryIconKey } from '@/types';

type IconComponent = React.ComponentType<{ className?: string; strokeWidth?: number }>;

/** Icon for each treatment fact shown with a gallery case. */
export const galleryIcons: Record<GalleryIconKey, IconComponent> = {
  implant: ImplantIcon,
  crown: CrownIcon,
  sparkle: SparkleToothIcon,
  tooth: ToothIcon,
  smile: Smile,
  chew: Utensils,
  shade: Palette,
  face: ScanFace,
  measure: Ruler,
  shield: ShieldCheck,
};

/** Icon for each gallery category badge. */
export function CategoryIcon({ category, className }: { category: string; className?: string }) {
  const Icon: IconComponent =
    category === 'Dental Implants'
      ? ImplantIcon
      : category === 'Cosmetic Dentistry'
        ? SparkleToothIcon
        : category === 'Prosthodontics'
          ? CrownIcon
          : ToothIcon;
  return <Icon className={className} />;
}
