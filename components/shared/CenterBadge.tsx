import { CenterLocation } from '@/lib/types';
import { CENTERS } from '@/lib/utils/constants';
import { Badge } from '@/components/ui/badge';

interface CenterBadgeProps {
  center: CenterLocation;
  showFullName?: boolean;
}

export function CenterBadge({ center, showFullName = false }: CenterBadgeProps) {
  const centerInfo = CENTERS[center];
  const displayName = showFullName ? centerInfo.name : centerInfo.displayName;

  return (
    <Badge
      style={{
        backgroundColor: centerInfo.color,
        color: 'white',
      }}
      className="font-medium"
    >
      {displayName}
    </Badge>
  );
}
