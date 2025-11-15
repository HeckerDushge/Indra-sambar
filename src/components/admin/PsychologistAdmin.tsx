import { useState, useEffect } from 'react';
import { useData } from '../DataContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Trash2, Edit } from 'lucide-react';

export function PsychologistAdmin() {
  const { psychologistSlots, addPsychologistSlot, updatePsychologistSlot, deletePsychologistSlot } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [formData, setFormData] = useState({
    day: 'Даваа',
    timeFrom: '',
    timeTo: '',
    available: true,
    isNew: false,
  });

  const days = ['Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан'];

  // Load phone number from localStorage
  useEffect(() => {
    const savedPhone = localStorage.getItem('psychologistPhone');
    if (savedPhone) {
      setPhoneNumber(savedPhone);
    }
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phone = e.target.value;
    setPhoneNumber(phone);
    localStorage.setItem('psychologistPhone', phone);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.timeFrom || !formData.timeTo) {
      alert('Цагийг оруулна уу');
      return;
    }

    if (editingId) {
      updatePsychologistSlot(editingId, formData);
    } else {
      addPsychologistSlot(formData);
    }

    setFormData({ day: 'Даваа', timeFrom: '', timeTo: '', available: true, isNew: false });
    setEditingId(null);
  };

  const handleEdit = (id: string) => {
    const slot = psychologistSlots.find(s => s.id === id);
    if (slot) {
      setFormData({
        day: slot.day,
        timeFrom: slot.timeFrom,
        timeTo: slot.timeTo,
        available: slot.available,
        isNew: slot.isNew,
      });
      setEditingId(id);
    }
  };

  const handleCancel = () => {
    setFormData({ day: 'Даваа', timeFrom: '', timeTo: '', available: true, isNew: false });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Phone Number */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-4">Холбоо барих утас</h3>
        <div className="space-y-2">
          <Label htmlFor="phone">Утасны дугаар</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Жишээ: 99112233"
            value={phoneNumber}
            onChange={handlePhoneChange}
          />
          <p className="text-gray-500">Энэ дугаар дэлгэц дээр QR кодоор харагдана</p>
        </div>
      </Card>

      {/* Add/Edit Form */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-4">
          {editingId ? 'Цаг засах' : 'Шинэ цаг нэмэх'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Өдөр</Label>
              <Select value={formData.day} onValueChange={(value) => setFormData({ ...formData, day: value })}>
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
              <Label htmlFor="timeFrom">Эхлэх цаг</Label>
              <input
                id="timeFrom"
                type="time"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.timeFrom}
                onChange={(e) => setFormData({ ...formData, timeFrom: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeTo">Дуусах цаг</Label>
              <input
                id="timeTo"
                type="time"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.timeTo}
                onChange={(e) => setFormData({ ...formData, timeTo: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>&nbsp;</Label>
              <div className="flex items-center gap-2 h-10">
                <Switch
                  id="available"
                  checked={formData.available}
                  onCheckedChange={(checked) => setFormData({ ...formData, available: checked })}
                />
                <Label htmlFor="available">Нээлттэй</Label>
              </div>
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
        <h3 className="text-blue-900 mb-4">Цагийн жагсаалт ({psychologistSlots.length})</h3>
        <div className="space-y-4">
          {psychologistSlots.map((slot) => (
            <div
              key={slot.id}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex-1">
                <div className="text-gray-900">
                  {slot.day} - {slot.timeFrom} - {slot.timeTo}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2 py-1 text-xs rounded ${
                    slot.available ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {slot.available ? 'Нээлттэй' : 'Захиалсан'}
                  </span>
                  {slot.isNew && (
                    <span className="px-2 py-1 bg-red-500 text-white text-xs rounded">
                      ШИНЭ
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(slot.id)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (confirm('Устгахдаа итгэлтэй байна уу?')) {
                      deletePsychologistSlot(slot.id);
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
          {psychologistSlots.length === 0 && (
            <p className="text-center text-gray-500 py-8">Цаг байхгүй байна</p>
          )}
        </div>
      </Card>
    </div>
  );
}
