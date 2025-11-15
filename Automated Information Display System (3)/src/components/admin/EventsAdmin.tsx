import { useState } from 'react';
import { useData, EventMedia } from '../DataContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Trash2, Edit, X, Upload } from 'lucide-react';

export function EventsAdmin() {
  const { events, addEvent, updateEvent, deleteEvent, uploadImage } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    imageUrl: '',
    isNew: false,
    gallery: [] as EventMedia[],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.date) {
      alert('Гарчиг, тайлбар, огноог бөглөнө үү');
      return;
    }

    try {
      if (editingId) {
        await updateEvent(editingId, formData);
      } else {
        await addEvent(formData);
      }

      setFormData({ title: '', description: '', date: '', imageUrl: '', isNew: false, gallery: [] });
      setEditingId(null);
      alert('Амжилттай хадгалагдлаа!');
    } catch (error) {
      alert('Алдаа гарлаа: ' + error);
    }
  };

  const handleEdit = (id: string) => {
    const event = events.find(e => e.id === id);
    if (event) {
      setFormData({
        title: event.title,
        description: event.description,
        date: event.date,
        imageUrl: event.imageUrl || '',
        isNew: event.isNew,
        gallery: event.gallery || [],
      });
      setEditingId(id);
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', description: '', date: '', imageUrl: '', isNew: false, gallery: [] });
    setEditingId(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsUploading(true);
        const downloadURL = await uploadImage(file, 'events');
        setFormData({ ...formData, imageUrl: downloadURL });
        alert('Зураг амжилттай хуулагдлаа!');
      } catch (error) {
        alert('Зураг хуулахад алдаа гарлаа: ' + error);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setIsUploading(true);
      try {
        const uploadPromises = Array.from(files).map(async (file) => {
          const downloadURL = await uploadImage(file, 'events/gallery');
          const newMedia: EventMedia = {
            id: Date.now().toString() + Math.random(),
            url: downloadURL,
            type: file.type.startsWith('video/') ? 'video' : 'image',
            caption: '',
          };
          return newMedia;
        });

        const uploadedMedia = await Promise.all(uploadPromises);
        setFormData(prev => ({
          ...prev,
          gallery: [...prev.gallery, ...uploadedMedia],
        }));
        alert('Бүх зураг амжилттай хуулагдлаа!');
      } catch (error) {
        alert('Зураг хуулахад алдаа гарлаа: ' + error);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleRemoveGalleryItem = (id: string) => {
    setFormData(prev => ({
      ...prev,
      gallery: prev.gallery.filter(item => item.id !== id),
    }));
  };

  const handleCaptionChange = (id: string, caption: string) => {
    setFormData(prev => ({
      ...prev,
      gallery: prev.gallery.map(item => 
        item.id === id ? { ...item, caption } : item
      ),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Add/Edit Form */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-4">
          {editingId ? 'Эвент засах' : 'Шинэ эвент нэмэх'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Гарчиг</Label>
              <Input
                id="title"
                type="text"
                placeholder="Жишээ: Хичээлийн жилийн нээлт"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Огноо</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Тайлбар</Label>
            <Textarea
              id="description"
              placeholder="Эвентийн дэлгэрэнгүй мэдээлэл"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Нүүр зураг (Картан дээр харагдана)</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </div>

          {formData.imageUrl && (
            <div className="space-y-2">
              <Label>Нүүр зургийн урьдчилсан харагдац</Label>
              <div className="max-w-md">
                <ImageWithFallback
                  src={formData.imageUrl}
                  alt="Preview"
                  className="w-full h-auto rounded-lg border-2 border-gray-200"
                />
              </div>
            </div>
          )}

          {/* Gallery Upload */}
          <div className="space-y-2">
            <Label htmlFor="gallery">Зураг, бичлэг цомог (Олон файл сонгож болно)</Label>
            <div className="flex items-center gap-2">
              <Input
                id="gallery"
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleGalleryUpload}
              />
              <Button type="button" variant="outline" onClick={() => document.getElementById('gallery')?.click()}>
                <Upload className="w-4 h-4 mr-2" />
                Нэмэх
              </Button>
            </div>
          </div>

          {/* Gallery Preview */}
          {formData.gallery.length > 0 && (
            <div className="space-y-2">
              <Label>Зураг, бичлэгийн цомог ({formData.gallery.length})</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {formData.gallery.map((media) => (
                  <div key={media.id} className="relative group">
                    <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 border-2 border-gray-200">
                      {media.type === 'image' ? (
                        <ImageWithFallback
                          src={media.url}
                          alt="Gallery item"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <video src={media.url} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveGalleryItem(media.id)}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <Input
                      type="text"
                      placeholder="Тайлбар (заавал биш)"
                      value={media.caption || ''}
                      onChange={(e) => handleCaptionChange(media.id, e.target.value)}
                      className="mt-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Switch
              id="isNew"
              checked={formData.isNew}
              onCheckedChange={(checked) => setFormData({ ...formData, isNew: checked })}
            />
            <Label htmlFor="isNew">"ШИНЭ" тэмдэг харуулах</Label>
          </div>

          <div className="flex gap-2">
            <Button type="submit">
              {editingId ? 'Хадгалах' : 'Нэмэх'}
            </Button>
            {editingId && (
              <Button type="button" variant="outline" onClick={handleCancel}>
                Болих
              </Button>
            )}
          </div>
        </form>
      </Card>

      {/* List */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-4">Эвентийн жагсаалт ({events.length})</h3>
        <div className="space-y-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
            >
              {event.imageUrl && (
                <div className="w-32 h-24 flex-shrink-0">
                  <ImageWithFallback
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              )}
              <div className="flex-1 space-y-1">
                <div className="text-gray-900">{event.title}</div>
                <div className="text-gray-600">{event.description}</div>
                <div className="text-gray-500">
                  {new Date(event.date).toLocaleDateString('mn-MN')}
                </div>
                {event.gallery && event.gallery.length > 0 && (
                  <div className="text-blue-600">
                    📷 {event.gallery.length} зураг, бичлэг
                  </div>
                )}
                {event.isNew && (
                  <span className="inline-block px-2 py-1 bg-red-500 text-white text-xs rounded">
                    ШИНЭ
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(event.id)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (confirm('Устгахдаа итгэлтэй байна уу?')) {
                      deleteEvent(event.id);
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
          {events.length === 0 && (
            <p className="text-center text-gray-500 py-8">Эвент байхгүй байна</p>
          )}
        </div>
      </Card>
    </div>
  );
}