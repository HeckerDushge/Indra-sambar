import { useState } from 'react';
import { useData } from '../DataContext';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Calendar, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';

export function EventsDisplay() {
  const { events } = useData();
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Sort events by date (newest first)
  const sortedEvents = [...events].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const handleEventClick = (event: typeof events[0]) => {
    setSelectedEvent(event);
    setCurrentImageIndex(0);
  };

  const handleClose = () => {
    setSelectedEvent(null);
    setCurrentImageIndex(0);
  };

  const handlePrevImage = () => {
    if (selectedEvent?.gallery) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedEvent.gallery!.length - 1 : prev - 1
      );
    }
  };

  const handleNextImage = () => {
    if (selectedEvent?.gallery) {
      setCurrentImageIndex((prev) => 
        prev === selectedEvent.gallery!.length - 1 ? 0 : prev + 1
      );
    }
  };

  if (events.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Эвентийн мэдээлэл байхгүй байна</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-blue-900 mb-2">Эвент ба мэдээ</h2>
          <p className="text-gray-600">Сургуулийн үйл явдлууд (Дарж дэлгэрэнгүй харна уу)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedEvents.map((event) => (
            <Card 
              key={event.id} 
              className="overflow-hidden hover:shadow-xl transition-all cursor-pointer relative transform hover:scale-105"
              onClick={() => handleEventClick(event)}
            >
              {event.isNew && (
                <Badge className="absolute top-4 right-4 z-10 bg-red-500 text-white">
                  ШИНЭ
                </Badge>
              )}
              
              {event.imageUrl && (
                <div className="w-full h-48 overflow-hidden bg-gray-100">
                  <ImageWithFallback
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(event.date).toLocaleDateString('mn-MN')}</span>
                </div>
                
                <h3 className="text-blue-900">{event.title}</h3>
                
                <p className="text-gray-700 line-clamp-3">{event.description}</p>

                {event.gallery && event.gallery.length > 0 && (
                  <div className="text-blue-600">
                    +{event.gallery.length} зураг, бичлэг
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Event Detail Dialog */}
      <Dialog open={!!selectedEvent} onOpenChange={handleClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedEvent && (
            <div className="space-y-6">
              <DialogHeader>
                <DialogTitle className="text-blue-900 pr-8">{selectedEvent.title}</DialogTitle>
                <DialogDescription className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(selectedEvent.date).toLocaleDateString('mn-MN')}</span>
                </DialogDescription>
              </DialogHeader>

              {/* Description */}
              <p className="text-gray-700">{selectedEvent.description}</p>

              {/* Gallery */}
              {selectedEvent.gallery && selectedEvent.gallery.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-blue-900">Зураг, бичлэг ({selectedEvent.gallery.length})</h3>
                  
                  {/* Main Image/Video Display */}
                  <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                    {selectedEvent.gallery[currentImageIndex].type === 'image' ? (
                      <ImageWithFallback
                        src={selectedEvent.gallery[currentImageIndex].url}
                        alt={selectedEvent.gallery[currentImageIndex].caption || selectedEvent.title}
                        className="w-full h-auto max-h-[500px] object-contain"
                      />
                    ) : (
                      <video
                        src={selectedEvent.gallery[currentImageIndex].url}
                        controls
                        className="w-full h-auto max-h-[500px]"
                      />
                    )}

                    {/* Navigation Arrows */}
                    {selectedEvent.gallery.length > 1 && (
                      <>
                        <button
                          onClick={handlePrevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                          onClick={handleNextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      </>
                    )}

                    {/* Image Counter */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/70 text-white rounded-full">
                      {currentImageIndex + 1} / {selectedEvent.gallery.length}
                    </div>
                  </div>

                  {/* Caption */}
                  {selectedEvent.gallery[currentImageIndex].caption && (
                    <p className="text-gray-600 text-center italic">
                      {selectedEvent.gallery[currentImageIndex].caption}
                    </p>
                  )}

                  {/* Thumbnail Gallery */}
                  <div className="grid grid-cols-6 gap-2">
                    {selectedEvent.gallery.map((media, index) => (
                      <button
                        key={media.id}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`aspect-square rounded overflow-hidden border-2 ${
                          index === currentImageIndex 
                            ? 'border-blue-600' 
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {media.type === 'image' ? (
                          <ImageWithFallback
                            src={media.url}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                            <span className="text-xs">▶</span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}