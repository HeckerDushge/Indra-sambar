import { useState } from 'react';
import { useData } from '../DataContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Trash2, Edit } from 'lucide-react';

export function MenuAdmin() {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    day: 'Даваа',
    mainDish: '',
    soup: '',
    secondDish: '',
    drinks: '',
    menuType: '1' as '1' | '2',
    gradeLevel: 'elementary' as 'elementary' | 'high',
  });

  const days = ['Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба', 'Ням'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.mainDish && !formData.soup && !formData.secondDish && !formData.drinks) {
      alert('Хамгийн багадаа нэг талбар бөглөнө үү');
      return;
    }

    if (editingId) {
      updateMenuItem(editingId, formData);
    } else {
      addMenuItem(formData);
    }

    setFormData({ 
      day: 'Даваа', 
      mainDish: '', 
      soup: '', 
      secondDish: '', 
      drinks: '', 
      menuType: '1', 
      gradeLevel: 'elementary' 
    });
    setEditingId(null);
  };

  const handleEdit = (id: string) => {
    const item = menuItems.find(m => m.id === id);
    if (item) {
      setFormData({
        day: item.day,
        mainDish: item.mainDish,
        soup: item.soup,
        secondDish: item.secondDish,
        drinks: item.drinks,
        menuType: item.menuType,
        gradeLevel: item.gradeLevel,
      });
      setEditingId(id);
    }
  };

  const handleCancel = () => {
    setFormData({ 
      day: 'Даваа', 
      mainDish: '', 
      soup: '', 
      secondDish: '', 
      drinks: '', 
      menuType: '1', 
      gradeLevel: 'elementary' 
    });
    setEditingId(null);
  };

  // Group menu items
  const menu1Elementary = menuItems.filter(m => m.menuType === '1' && m.gradeLevel === 'elementary');
  const menu1High = menuItems.filter(m => m.menuType === '1' && m.gradeLevel === 'high');
  const menu2Elementary = menuItems.filter(m => m.menuType === '2' && m.gradeLevel === 'elementary');
  const menu2High = menuItems.filter(m => m.menuType === '2' && m.gradeLevel === 'high');

  const MenuList = ({ items, title }: { items: typeof menuItems; title: string }) => (
    <div className="space-y-3">
      <h4 className="text-blue-900">{title} - {items.length} өдөр</h4>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
        >
          <div className="flex-1 space-y-1">
            <div className="text-gray-900">{item.day}</div>
            {item.mainDish && (
              <div className="text-gray-600">
                <span className="text-gray-500">Хоол:</span> {item.mainDish}
              </div>
            )}
            {item.soup && (
              <div className="text-gray-600">
                <span className="text-gray-500">Шөл:</span> {item.soup}
              </div>
            )}
            {item.secondDish && (
              <div className="text-gray-600">
                <span className="text-gray-500">2-р хоол:</span> {item.secondDish}
              </div>
            )}
            {item.drinks && (
              <div className="text-gray-600">
                <span className="text-gray-500">Уух зүйлс:</span> {item.drinks}
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleEdit(item.id)}
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (confirm('Устгахдаа итгэлтэй байна уу?')) {
                  deleteMenuItem(item.id);
                }
              }}
            >
              <Trash2 className="w-4 h-4 text-red-500" />
            </Button>
          </div>
        </div>
      ))}
      {items.length === 0 && (
        <p className="text-center text-gray-400 py-4">Цэс байхгүй байна</p>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Add/Edit Form */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-4">
          {editingId ? 'Цэс засах' : 'Шинэ цэс нэмэх'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <Label>Цэсийн төрөл</Label>
              <Select value={formData.menuType} onValueChange={(value: '1' | '2') => setFormData({ ...formData, menuType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1-р цэс</SelectItem>
                  <SelectItem value="2">2-р цэс</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Түвшин</Label>
              <Select value={formData.gradeLevel} onValueChange={(value: 'elementary' | 'high') => setFormData({ ...formData, gradeLevel: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="elementary">Бага анги</SelectItem>
                  <SelectItem value="high">Ахлах анги</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mainDish">Хоол</Label>
              <Input
                id="mainDish"
                type="text"
                placeholder="Жишээ: Будаа, мах"
                value={formData.mainDish}
                onChange={(e) => setFormData({ ...formData, mainDish: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="soup">Шөл</Label>
              <Input
                id="soup"
                type="text"
                placeholder="Жишээ: Гурилтай шөл"
                value={formData.soup}
                onChange={(e) => setFormData({ ...formData, soup: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondDish">2-р хоол</Label>
              <Input
                id="secondDish"
                type="text"
                placeholder="Жишээ: Салат"
                value={formData.secondDish}
                onChange={(e) => setFormData({ ...formData, secondDish: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="drinks">Уух зүйлс</Label>
              <Input
                id="drinks"
                type="text"
                placeholder="Жишээ: Сүү, цай"
                value={formData.drinks}
                onChange={(e) => setFormData({ ...formData, drinks: e.target.value })}
              />
            </div>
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

      {/* Menu 1 Lists */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-6">1-р цэс (1, 3, 5, 7-р долоо хоног)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MenuList items={menu1Elementary} title="Бага анги" />
          <MenuList items={menu1High} title="Ахлах анги" />
        </div>
      </Card>

      {/* Menu 2 Lists */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-6">2-р цэс (2, 4, 6-р долоо хоног)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MenuList items={menu2Elementary} title="Бага анги" />
          <MenuList items={menu2High} title="Ахлах анги" />
        </div>
      </Card>
    </div>
  );
}
