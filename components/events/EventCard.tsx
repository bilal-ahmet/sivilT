import Link from 'next/link';
import { Event } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CenterBadge } from '@/components/shared/CenterBadge';
import { Badge } from '@/components/ui/badge';
import { dateUtils } from '@/lib/utils/dateUtils';
import { Calendar, Clock, Building2, User, Mail, Phone, Star } from 'lucide-react';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const isPast = dateUtils.isPastEvent(event.date, event.endTime);
  const isToday = dateUtils.isToday(event.date);

  return (
    <Link href={`/etkinlikler/${event.id}`}>
      <Card className={`hover:shadow-lg transition-shadow cursor-pointer ${isPast ? 'opacity-60' : ''}`}>
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="text-lg">{event.title}</CardTitle>
              <CardDescription className="mt-1">
                {event.organizationName}
              </CardDescription>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <CenterBadge center={event.center} />
              {isToday && (
                <Badge variant="destructive" className="text-xs">
                  Bugün
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <span>{event.organizationType}</span>
            </div>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{dateUtils.formatDate(event.date, 'dd MMMM yyyy, EEEE')}</span>
            </div>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{event.startTime} - {event.endTime} ({event.duration} dk)</span>
            </div>
            
            {event.description && (
              <p className="text-muted-foreground mt-3 line-clamp-2">
                {event.description}
              </p>
            )}

            <div className="pt-3 border-t mt-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <User className="h-3 w-3" />
                  <span>{event.contactPerson.name}</span>
                </div>
                {event.averageRating && (
                  <div className="flex items-center gap-1 text-xs font-medium">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{event.averageRating.toFixed(1)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
