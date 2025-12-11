'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { eventSchema, EventFormValues } from '@/lib/schemas/eventSchema';
import { Event, ConflictingEvent } from '@/lib/types';
import { useEventStore } from '@/lib/stores/eventStore';
import { dateUtils } from '@/lib/utils/dateUtils';
import { CENTERS, ORGANIZATION_TYPES, SUGGESTED_DURATIONS, TR_LABELS, TIME_SLOTS } from '@/lib/utils/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface EventFormProps {
  event?: Event;
  onSuccess: () => void;
  onCancel: () => void;
}

export function EventForm({ event, onSuccess, onCancel }: EventFormProps) {
  const { addEvent, updateEvent, events } = useEventStore();
  const [conflicts, setConflicts] = useState<ConflictingEvent[]>([]);

  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: event
      ? {
          title: event.title,
          organizationName: event.organizationName,
          organizationType: event.organizationType,
          center: event.center,
          date: event.date,
          startTime: event.startTime,
          endTime: event.endTime,
          description: event.description || '',
          contactPerson: event.contactPerson,
        }
      : {
          title: '',
          organizationName: '',
          organizationType: 'Dernek',
          center: 'izmit-carsi',
          date: dateUtils.getCurrentDate(),
          startTime: '09:00',
          endTime: '10:00',
          description: '',
          contactPerson: {
            name: '',
            phone: '',
            email: '',
          },
        },
  });

  // Watch form values for conflict detection
  const watchCenter = form.watch('center');
  const watchDate = form.watch('date');
  const watchStartTime = form.watch('startTime');
  const watchEndTime = form.watch('endTime');

  useEffect(() => {
    if (watchCenter && watchDate && watchStartTime && watchEndTime) {
      const foundConflicts = dateUtils.findConflicts(
        events,
        watchCenter,
        watchDate,
        watchStartTime,
        watchEndTime,
        event?.id
      );
      setConflicts(foundConflicts);
    }
  }, [watchCenter, watchDate, watchStartTime, watchEndTime, events, event?.id]);

  const onSubmit = (data: EventFormValues) => {
    // Don't allow submission if there are conflicts
    if (conflicts.length > 0) {
      return;
    }

    const duration = dateUtils.calculateDuration(data.startTime, data.endTime);

    if (event) {
      // Update existing event
      const updatedEvent: Event = {
        ...event,
        ...data,
        duration,
        updatedAt: new Date().toISOString(),
      };
      updateEvent(event.id, updatedEvent);
    } else {
      // Create new event
      const newEvent: Event = {
        id: uuidv4(),
        ...data,
        duration,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      addEvent(newEvent);
    }

    onSuccess();
  };

  const handleDurationSelect = (durationMinutes: number) => {
    const startTime = form.getValues('startTime');
    const endTime = dateUtils.addDuration(startTime, durationMinutes);
    form.setValue('endTime', endTime);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Conflict Alert */}
        {conflicts.length > 0 && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Zaman Çakışması</AlertTitle>
            <AlertDescription>
              <p className="mb-2">Seçtiğiniz tarih ve saatte merkezde başka bir etkinlik bulunmaktadır:</p>
              {conflicts.map((conflict, index) => (
                <div key={index} className="mt-2 p-2 bg-destructive/10 rounded text-sm">
                  <p className="font-semibold">{conflict.event.title}</p>
                  <p className="text-xs">{conflict.event.organizationName}</p>
                  <p className="text-xs">{conflict.event.startTime} - {conflict.event.endTime}</p>
                </div>
              ))}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {/* Event Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>{TR_LABELS.eventForm.title}</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: Kadın Hakları Semineri" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Organization Name */}
          <FormField
            control={form.control}
            name="organizationName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{TR_LABELS.eventForm.organization}</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: İzmit Kadın Platformu" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Organization Type */}
          <FormField
            control={form.control}
            name="organizationType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{TR_LABELS.eventForm.organizationType}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Tür seçiniz" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {ORGANIZATION_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Center */}
          <FormField
            control={form.control}
            name="center"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{TR_LABELS.eventForm.center}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Merkez seçiniz" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {Object.entries(CENTERS).map(([key, center]) => (
                      <SelectItem key={key} value={key}>
                        {center.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Date */}
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{TR_LABELS.eventForm.date}</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Start Time */}
          <FormField
            control={form.control}
            name="startTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{TR_LABELS.eventForm.startTime}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Başlangıç saati" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {TIME_SLOTS.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* End Time */}
          <FormField
            control={form.control}
            name="endTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{TR_LABELS.eventForm.endTime}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Bitiş saati" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {TIME_SLOTS.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Suggested Durations */}
          <div className="md:col-span-2">
            <FormLabel>{TR_LABELS.eventForm.suggestedDurations}</FormLabel>
            <div className="flex flex-wrap gap-2 mt-2">
              {SUGGESTED_DURATIONS.map((duration) => (
                <Button
                  key={duration.minutes}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleDurationSelect(duration.minutes)}
                >
                  {duration.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>{TR_LABELS.eventForm.description}</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Etkinlik hakkında ek bilgiler..."
                    className="resize-none"
                    rows={3}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Contact Person Name */}
          <FormField
            control={form.control}
            name="contactPerson.name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{TR_LABELS.eventForm.contactName}</FormLabel>
                <FormControl>
                  <Input placeholder="Adı Soyadı" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Contact Person Phone */}
          <FormField
            control={form.control}
            name="contactPerson.phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{TR_LABELS.eventForm.phone}</FormLabel>
                <FormControl>
                  <Input placeholder="05551234567" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Contact Person Email */}
          <FormField
            control={form.control}
            name="contactPerson.email"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>{TR_LABELS.eventForm.email}</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="ornek@email.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Form Actions */}
        <div className="flex gap-4 justify-end">
          <Button type="button" variant="outline" onClick={onCancel}>
            {TR_LABELS.eventForm.cancel}
          </Button>
          <Button type="submit" disabled={conflicts.length > 0}>
            {event ? TR_LABELS.eventForm.update : TR_LABELS.eventForm.create}
          </Button>
        </div>
      </form>
    </Form>
  );
}
