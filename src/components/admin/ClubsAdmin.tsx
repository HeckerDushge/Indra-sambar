import { useState } from 'react';
import { useData } from '../DataContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Trash2, Edit } from 'lucide-react';

export function ClubsAdmin() {
  const { clubs, addClub, updateClub, deleteClub } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    dayOfWeek: 'Даваа',
    schedule: '',
    teacher: '',
    cabinet: '',
    isNew: false,
  });

  const days = ['Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба', 'Ням'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.type || !formData.schedule || !formData.teacher || !formData.cabinet) {
      alert('Бүх талбарыг бөглөнө үү');
      return;
    }

    if (editingId) {
      updateClub(editingId, formData);
    } else {
      addClub(formData);
    }

    setFormData({ name: '', type: '', dayOfWeek: 'Даваа', schedule: '', teacher: '', cabinet: '', isNew: false });
    setEditingId(null);
  };

  const handleEdit = (id: string) => {
    const club = clubs.find(c => c.id === id);
    if (club) {
      setFormData({
        name: club.name,
        type: club.type,
        dayOfWeek: club.dayOfWeek,
        schedule: club.schedule,
        teacher: club.teacher,
        cabinet: club.cabinet,
        isNew: club.isNew,
      });
      setEditingId(id);
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', type: '', dayOfWeek: 'Даваа', schedule: '', teacher: '', cabinet: '', isNew: false });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Add/Edit Form */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-4">
          {editingId ? 'Дугуйлан засах' : 'Шинэ дугуйлан нэмэх'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Дугуйлангийн нэр</Label>
              <Input
                id="name"
                type="text"
                placeholder="Жишээ: Сагсан бөмбөг"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Төрөл</Label>
              <Input
                id="type"
                type="text"
                placeholder="Жишээ: Спорт, Урлаг"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Долоо хоногийн өдөр</Label>
              <Select value={formData.dayOfWeek} onValueChange={(value) => setFormData({ ...formData, dayOfWeek: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {days.map((day) => (
                    <SelectItem key={day} value={day}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cabinet">Кабинет</Label>
              <Input
                id="cabinet"
                type="text"
                placeholder="Жишээ: 201, Спорт заал"
                value={formData.cabinet}
                onChange={(e) => setFormData({ ...formData, cabinet: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="schedule">Цаг</Label>
              <Input
                id="schedule"
                type="text"
                placeholder="Жишээ: 15:00-16:00"
                value={formData.schedule}
                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="teacher">Багш</Label>
              <Input
                id="teacher"
                type="text"
                placeholder="Багшийн нэр"
                value={formData.teacher}
                onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
              />
            </div>
          </div>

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
        <h3 className="text-blue-900 mb-4">Дугуйлангийн жагсаалт ({clubs.length})</h3>
        <div className="space-y-4">
          {clubs.map((club) => (
            <div
              key={club.id}
              className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex-1 space-y-1">
                <div className="text-gray-900">{club.name}</div>
                <div className="text-gray-600">
                  <span className="text-gray-500">Өдөр:</span> {club.dayOfWeek}
                </div>
                <div className="text-gray-600">
                  <span className="text-gray-500">Төрөл:</span> {club.type}
                </div>
                <div className="text-gray-600">
                  <span className="text-gray-500">Кабинет:</span> {club.cabinet}
                </div>
                <div className="text-gray-600">
                  <span className="text-gray-500">Цаг:</span> {club.schedule}
                </div>
                <div className="text-gray-600">
                  <span className="text-gray-500">Багш:</span> {club.teacher}
                </div>
                {club.isNew && (
                  <span className="inline-block px-2 py-1 bg-red-500 text-white text-xs rounded">
                    ШИНЭ
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(club.id)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (confirm('Устгахдаа итгэлтэй байна уу?')) {
                      deleteClub(club.id);
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
          {clubs.length === 0 && (
            <p className="text-center text-gray-500 py-8">Дугуйлан байхгүй байна</p>
          )}
        </div>
      </Card>
    </div>
  );
}
