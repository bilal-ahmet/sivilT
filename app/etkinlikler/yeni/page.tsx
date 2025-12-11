'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { EventForm } from '@/components/events/EventForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NewEventPage() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push('/etkinlikler');
  };

  const handleCancel = () => {
    router.back();
  };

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
          <CardTitle>Yeni Etkinlik Oluştur</CardTitle>
          <CardDescription>
            Sivil toplum merkezi için yeni bir etkinlik kaydı oluşturun
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EventForm onSuccess={handleSuccess} onCancel={handleCancel} />
        </CardContent>
      </Card>
    </div>
  );
}
