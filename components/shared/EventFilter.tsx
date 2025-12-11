'use client';

import { useState } from 'react';
import { FilterOptions, CenterLocation, OrganizationType } from '@/lib/types';
import { CENTERS, ORGANIZATION_TYPES, TR_LABELS } from '@/lib/utils/constants';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface EventFilterProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  onClear: () => void;
}

export function EventFilter({ filters, onFilterChange, onClear }: EventFilterProps) {
  const toggleCenter = (center: CenterLocation) => {
    const newCenters = filters.centers.includes(center)
      ? filters.centers.filter((c) => c !== center)
      : [...filters.centers, center];
    
    onFilterChange({ ...filters, centers: newCenters });
  };

  const toggleOrganizationType = (type: OrganizationType) => {
    const newTypes = filters.organizationTypes.includes(type)
      ? filters.organizationTypes.filter((t) => t !== type)
      : [...filters.organizationTypes, type];
    
    onFilterChange({ ...filters, organizationTypes: newTypes });
  };

  const hasActiveFilters = 
    filters.centers.length > 0 || 
    filters.organizationTypes.length > 0 || 
    filters.dateRange !== undefined;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{TR_LABELS.filter.title}</CardTitle>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onClear}>
              <X className="h-4 w-4 mr-1" />
              {TR_LABELS.filter.clear}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Center Filter */}
        <div>
          <h3 className="text-sm font-medium mb-3">Merkezler</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(CENTERS).map(([key, center]) => {
              const isSelected = filters.centers.includes(key as CenterLocation);
              return (
                <Badge
                  key={key}
                  variant={isSelected ? 'default' : 'outline'}
                  className="cursor-pointer"
                  style={
                    isSelected
                      ? { backgroundColor: center.color, color: 'white' }
                      : {}
                  }
                  onClick={() => toggleCenter(key as CenterLocation)}
                >
                  {center.displayName}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Organization Type Filter */}
        <div>
          <h3 className="text-sm font-medium mb-3">Kurum Türü</h3>
          <div className="flex flex-wrap gap-2">
            {ORGANIZATION_TYPES.map((type) => {
              const isSelected = filters.organizationTypes.includes(type);
              return (
                <Badge
                  key={type}
                  variant={isSelected ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleOrganizationType(type)}
                >
                  {type}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Date Range Filter (Optional - can be expanded later) */}
        {filters.dateRange && (
          <div>
            <h3 className="text-sm font-medium mb-3">{TR_LABELS.filter.dateRange}</h3>
            <div className="text-sm text-muted-foreground">
              {filters.dateRange.start.toLocaleDateString('tr-TR')} -{' '}
              {filters.dateRange.end.toLocaleDateString('tr-TR')}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
