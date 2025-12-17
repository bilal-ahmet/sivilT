'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useEventStore } from '@/lib/stores/eventStore';
import { EventForm } from '@/components/events/EventForm';
import { EventRating } from '@/components/events/EventRating';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CenterBadge } from '@/components/shared/CenterBadge';
import { dateUtils } from '@/lib/utils/dateUtils';
import { TR_LABELS } from '@/lib/utils/constants';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Building2, 
  User, 
  Mail, 
  Phone,
  Edit,
  Trash2
} from 'lucide-react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getEventById, deleteEvent, loadEvents, addRating } = useEventStore();
  const [event, setEvent] = useState(getEventById(params.id as string));
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    loadEvents();
    setMounted(true);
  }, [loadEvents]);

  useEffect(() => {
    if (mounted) {
      const foundEvent = getEventById(params.id as string);
      setEvent(foundEvent);
    }
  }, [params.id, getEventById, mounted]);

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Etkinlik bulunamadı</p>
            <div className="flex justify-center mt-4">
              <Button asChild>
                <Link href="/etkinlikler">Etkinliklere Dön</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleDelete = () => {
    deleteEvent(event.id);
    router.push('/etkinlikler');
  };

  const handleEditSuccess = () => {
    setIsEditing(false);
    const updatedEvent = getEventById(params.id as string);
    setEvent(updatedEvent);
  };

  if (isEditing) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button variant="ghost" onClick={() => setIsEditing(false)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          İptal
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Etkinliği Düzenle</CardTitle>
            <CardDescription>Etkinlik bilgilerini güncelleyin</CardDescription>
          </CardHeader>
          <CardContent>
            <EventForm
              event={event}
              onSuccess={handleEditSuccess}
              onCancel={() => setIsEditing(false)}
            />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/etkinlikler">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Geri
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <CenterBadge center={event.center} />
                <Badge variant={event.status === 'confirmed' ? 'default' : 'secondary'}>
                  {TR_LABELS.event.status[event.status]}
                </Badge>
              </div>
              <CardTitle className="text-2xl">{event.title}</CardTitle>
              <CardDescription className="text-lg mt-1">
                {event.organizationName}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={() => setIsEditing(true)}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsDeleteDialogOpen(true)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Event Details */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Kurum Türü</p>
                  <p className="font-medium">{event.organizationType}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Tarih</p>
                  <p className="font-medium">
                    {dateUtils.formatDate(event.date, 'dd MMMM yyyy, EEEE')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Saat</p>
                  <p className="font-medium">
                    {event.startTime} - {event.endTime} ({event.duration} dakika)
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-3">İletişim Bilgileri</h3>
                
                <div className="flex items-start gap-3 mb-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">İletişim Kişisi</p>
                    <p className="font-medium">{event.contactPerson.name}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 mb-3">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Telefon</p>
                    <p className="font-medium">{event.contactPerson.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">E-posta</p>
                    <p className="font-medium">{event.contactPerson.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          {event.description && (
            <div>
              <h3 className="font-semibold mb-2">Açıklama</h3>
              <p className="text-muted-foreground">{event.description}</p>
            </div>
          )}

          {/* Metadata */}
          <div className="pt-4 border-t text-xs text-muted-foreground">
            <p>Oluşturulma: {dateUtils.formatDate(event.createdAt, 'dd MMMM yyyy HH:mm')}</p>
            <p>Son Güncelleme: {dateUtils.formatDate(event.updatedAt, 'dd MMMM yyyy HH:mm')}</p>
          </div>
        </CardContent>
      </Card>

      {/* Event Rating Section */}
      <div className="mt-6">
        <EventRating
          eventId={event.id}
          ratings={event.ratings}
          onAddRating={(rating) => {
            addRating(event.id, rating);
            const updatedEvent = getEventById(params.id as string);
            setEvent(updatedEvent);
          }}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Etkinliği Sil</DialogTitle>
            <DialogDescription>
              {TR_LABELS.event.confirmDelete}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              {TR_LABELS.eventForm.cancel}
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              {TR_LABELS.eventForm.delete}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
