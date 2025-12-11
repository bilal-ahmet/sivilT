'use client';

import { useEffect, useState } from 'react';
import { useEventStore } from '@/lib/stores/eventStore';
import { initializeMockData } from '@/lib/data/mockEvents';
import { EventList } from '@/components/events/EventList';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Plus, Building2 } from 'lucide-react';
import Link from 'next/link';
import { dateUtils } from '@/lib/utils/dateUtils';
import { CENTERS } from '@/lib/utils/constants';

export default function HomePage() {
  const { events, loadEvents } = useEventStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    initializeMockData();
    loadEvents();
    setMounted(true);
  }, [loadEvents]);

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  // Get today's events
  const today = dateUtils.getCurrentDate();
  const todayEvents = events.filter((event) => event.date === today);

  // Get upcoming events (next 7 days)
  const sevenDaysLater = new Date();
  sevenDaysLater.setDate(sevenDaysLater.getDate() + 7);
  const upcomingEvents = events
    .filter((event) => {
      const eventDate = new Date(event.date);
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      return eventDate >= now && eventDate <= sevenDaysLater;
    })
    .sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) return dateCompare;
      return a.startTime.localeCompare(b.startTime);
    })
    .slice(0, 6);

  // Calculate center statistics
  const centerStats = Object.entries(CENTERS).map(([key, center]) => {
    const centerEvents = upcomingEvents.filter((e) => e.center === key);
    return {
      ...center,
      eventCount: centerEvents.length,
    };
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Sivil Toplum Merkezleri</h1>
        <p className="text-xl text-muted-foreground mb-6">
          Etkinlik Takip ve Yönetim Sistemi
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href="/etkinlikler/yeni">
              <Plus className="mr-2 h-5 w-5" />
              Yeni Etkinlik Oluştur
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/takvim">
              <Calendar className="mr-2 h-5 w-5" />
              Takvimi Görüntüle
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        {centerStats.map((center) => (
          <Card key={center.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {center.displayName}
              </CardTitle>
              <Building2
                className="h-4 w-4"
                style={{ color: center.color }}
              />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{center.eventCount}</div>
              <p className="text-xs text-muted-foreground">
                Yaklaşan etkinlik (7 gün)
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Today's Events */}
      {todayEvents.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Bugünün Etkinlikleri</h2>
          <EventList events={todayEvents} />
        </div>
      )}

      {/* Upcoming Events */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Yaklaşan Etkinlikler</h2>
          <Button asChild variant="outline" size="sm">
            <Link href="/etkinlikler">Tümünü Gör</Link>
          </Button>
        </div>
        <EventList
          events={upcomingEvents}
          emptyMessage="Önümüzdeki 7 gün içinde etkinlik bulunmamaktadır."
        />
      </div>

      {/* Info Section */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Sivil Toplum Merkezleri Hakkında</CardTitle>
          <CardDescription>
            Kocaeli Büyükşehir Belediyesi Sivil Toplum Merkezleri
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Merkezlerimiz</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>İzmit Çarşı Sivil Toplum Merkezi</li>
              <li>İzmit Fuar Sivil Toplum Merkezi</li>
              <li>Gebze Sivil Toplum Merkezi</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Kimler Faydalanabilir?</h3>
            <p className="text-sm text-muted-foreground">
              Sivil Toplum Merkezlerinden tüm STK, dernek, vakıf, öğrenci kulübü, 
              esnaf ve meslek odaları ile sendikalar faydalanabilir.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Çalışma Saatleri</h3>
            <p className="text-sm text-muted-foreground">
              Sivil Toplum Merkezleri 08:30-22:00 saatleri arasında kullanılabilir.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
