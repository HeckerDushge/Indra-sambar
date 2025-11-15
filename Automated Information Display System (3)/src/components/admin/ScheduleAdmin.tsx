import { useState } from 'react';
import { useData } from '../DataContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Trash2, Edit, Upload } from 'lucide-react';

export function ScheduleAdmin() {
  const { schedules, addSchedule, updateSchedule, deleteSchedule, uploadImage } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    grade: '',
    imageUrl: '',
    isNew: false,
    isAllGrades: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.imageUrl) {
      alert('Зураг оруулна уу');
      return;
    }

    if (!formData.isAllGrades && !formData.grade) {
      alert('Ангийн дугаар оруулна уу эсвэл "Бүх ангийн нэгдсэн хуваарь" сонгоно уу');
      return;
    }

    try {
      if (editingId) {
        await updateSchedule(editingId, formData);
      } else {
        await addSchedule(formData);
      }

      setFormData({ grade: '', imageUrl: '', isNew: false, isAllGrades: false });
      setIsEditing(false);
      setEditingId(null);
      alert('Амжилттай хадгалагдлаа!');
    } catch (error) {
      alert('Алдаа гарлаа: ' + error);
    }
  };

  const handleEdit = (id: string) => {
    const schedule = schedules.find(s => s.id === id);
    if (schedule) {
      setFormData({
        grade: schedule.grade,
        imageUrl: schedule.imageUrl,
        isNew: schedule.isNew,
        isAllGrades: schedule.isAllGrades || false,
      });
      setEditingId(id);
      setIsEditing(true);
    }
  };

  const handleCancel = () => {
    setFormData({ grade: '', imageUrl: '', isNew: false, isAllGrades: false });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsUploading(true);
        const downloadURL = await uploadImage(file, 'schedules');
        setFormData({ ...formData, imageUrl: downloadURL });
        alert('Зураг амжилттай хуулагдлаа!');
      } catch (error) {
        alert('Зураг хуулахад алдаа гарлаа: ' + error);
      } finally {
        setIsUploading(false);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Add/Edit Form */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-4">
          {editingId ? 'Хуваарь засах' : 'Шинэ хуваарь нэмэх'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-2 p-4 bg-blue-50 rounded-lg">
            <Switch
              id="isAllGrades"
              checked={formData.isAllGrades}
              onCheckedChange={(checked) => setFormData({ ...formData, isAllGrades: checked })}
            />
            <Label htmlFor="isAllGrades">Бүх ангийн нэгдсэн хуваарь (Бүх анги нэг зураг дээр)</Label>
          </div>

          {!formData.isAllGrades && (
            <div className="space-y-2">
              <Label htmlFor="grade">Анги</Label>
              <Input
                id="grade"
                type="text"
                placeholder="Жишээ: 1, 2, 3"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="image">Зураг оруулах</Label>
            <div className="flex items-center gap-2">
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={isUploading}
              />
              {isUploading && (
                <div className="flex items-center gap-2 text-blue-600">
                  <Upload className="w-4 h-4 animate-pulse" />
                  <span className="text-sm">Уншиж байна...</span>
                </div>
              )}
            </div>
          </div>

          {formData.imageUrl && (
            <div className="space-y-2">
              <Label>Зургийн урьдчилсан харагдац</Label>
              <div className="max-w-md">
                <ImageWithFallback
                  src={formData.imageUrl}
                  alt="Preview"
                  className="w-full h-auto rounded-lg border-2 border-gray-200"
                />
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
            <Button type="submit" disabled={isUploading}>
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
        <h3 className="text-blue-900 mb-4">Хуваарийн жагсаалт ({schedules.length})</h3>
        <div className="space-y-4">
          {schedules.map((schedule) => (
            <div
              key={schedule.id}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
            >
              <div className="w-32 h-24 flex-shrink-0">
                <ImageWithFallback
                  src={schedule.imageUrl}
                  alt={schedule.isAllGrades ? 'Бүх анги' : `${schedule.grade}-р анги`}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div className="flex-1">
                <div className="text-gray-900">
                  {schedule.isAllGrades ? 'Бүх ангийн нэгдсэн хуваарь' : `${schedule.grade}-р анги`}
                </div>
                {schedule.isNew && (
                  <span className="inline-block px-2 py-1 bg-red-500 text-white text-xs rounded mt-1">
                    ШИНЭ
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(schedule.id)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    if (confirm('Устгахдаа итгэлтэй байна уу?')) {
                      try {
                        await deleteSchedule(schedule.id);
                        alert('Амжилттай устгагдлаа!');
                      } catch (error) {
                        alert('Устгахад алдаа гарлаа: ' + error);
                      }
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
          {schedules.length === 0 && (
            <p className="text-center text-gray-500 py-8">Хуваарь байхгүй байна</p>
          )}
        </div>
      </Card>
    </div>
  );
}