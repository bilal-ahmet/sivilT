'use client';

import { useState } from 'react';
import { EventRating as Rating } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface EventRatingProps {
  eventId: string;
  ratings?: Rating[];
  onAddRating: (rating: Omit<Rating, 'id' | 'createdAt'>) => void;
}

export function EventRating({ eventId, ratings = [], onAddRating }: EventRatingProps) {
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [raterName, setRaterName] = useState('');
  const [raterEmail, setRaterEmail] = useState('');

  const averageRating = ratings.length > 0
    ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0 || !raterName || !raterEmail) {
      alert('Lütfen tüm zorunlu alanları doldurun');
      return;
    }

    onAddRating({
      eventId,
      rating,
      comment: comment || undefined,
      raterName,
      raterEmail,
    });

    // Reset form
    setRating(0);
    setComment('');
    setRaterName('');
    setRaterEmail('');
    setShowForm(false);
  };

  const renderStars = (count: number, interactive = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && setRating(star)}
            onMouseEnter={() => interactive && setHoveredRating(star)}
            onMouseLeave={() => interactive && setHoveredRating(0)}
            className={`${interactive ? 'cursor-pointer' : 'cursor-default'} transition-colors`}
          >
            <Star
              className={`h-5 w-5 ${
                star <= (interactive ? (hoveredRating || rating) : count)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Değerlendirmeler</CardTitle>
          {!showForm && (
            <Button onClick={() => setShowForm(true)} size="sm">
              Değerlendir
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Average Rating */}
        {ratings.length > 0 && (
          <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
            <div className="text-center">
              <div className="text-3xl font-bold">{averageRating.toFixed(1)}</div>
              <div className="text-sm text-muted-foreground">/ 5</div>
            </div>
            <div>
              {renderStars(Math.round(averageRating))}
              <div className="text-sm text-muted-foreground mt-1">
                {ratings.length} değerlendirme
              </div>
            </div>
          </div>
        )}

        {/* Rating Form */}
        {showForm && (
          <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg">
            <div>
              <Label>Puan *</Label>
              <div className="mt-2">{renderStars(rating, true)}</div>
            </div>

            <div>
              <Label htmlFor="raterName">Adınız *</Label>
              <Input
                id="raterName"
                value={raterName}
                onChange={(e) => setRaterName(e.target.value)}
                placeholder="Adınız Soyadınız"
                required
              />
            </div>

            <div>
              <Label htmlFor="raterEmail">E-posta *</Label>
              <Input
                id="raterEmail"
                type="email"
                value={raterEmail}
                onChange={(e) => setRaterEmail(e.target.value)}
                placeholder="email@example.com"
                required
              />
            </div>

            <div>
              <Label htmlFor="comment">Yorumunuz</Label>
              <Textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Etkinlik hakkındaki görüşleriniz..."
                rows={4}
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit">Gönder</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForm(false);
                  setRating(0);
                  setComment('');
                  setRaterName('');
                  setRaterEmail('');
                }}
              >
                İptal
              </Button>
            </div>
          </form>
        )}

        {/* Ratings List */}
        {ratings.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold">Tüm Değerlendirmeler</h4>
            {ratings.map((r) => (
              <div key={r.id} className="p-3 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{r.raterName}</div>
                  {renderStars(r.rating)}
                </div>
                {r.comment && (
                  <p className="text-sm text-muted-foreground">{r.comment}</p>
                )}
                <div className="text-xs text-muted-foreground">
                  {new Date(r.createdAt).toLocaleDateString('tr-TR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {ratings.length === 0 && !showForm && (
          <p className="text-center text-muted-foreground py-8">
            Henüz değerlendirme yapılmamış
          </p>
        )}
      </CardContent>
    </Card>
  );
}
