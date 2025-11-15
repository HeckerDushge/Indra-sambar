import { useState } from 'react';
import { useData } from '../DataContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Trash2, Edit } from 'lucide-react';

export function RulesAdmin() {
  const { rules, addRule, updateRule, deleteRule } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isNew: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      alert('Бүх талбарыг бөглөнө үү');
      return;
    }

    if (editingId) {
      updateRule(editingId, formData);
    } else {
      addRule(formData);
    }

    setFormData({ title: '', description: '', isNew: false });
    setEditingId(null);
  };

  const handleEdit = (id: string) => {
    const rule = rules.find(r => r.id === id);
    if (rule) {
      setFormData({
        title: rule.title,
        description: rule.description,
        isNew: rule.isNew,
      });
      setEditingId(id);
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', description: '', isNew: false });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Add/Edit Form */}
      <Card className="p-6">
        <h3 className="text-blue-900 mb-4">
          {editingId ? 'Дүрэм засах' : 'Шинэ дүрэм нэмэх'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Гарчиг</Label>
            <Input
              id="title"
              type="text"
              placeholder="Жишээ: Цагийн баримтлал"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Тайлбар</Label>
            <Textarea
              id="description"
              placeholder="Дүрмийн дэлгэрэнгүй тайлбар бичнэ үү"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
            />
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
        <h3 className="text-blue-900 mb-4">Дүрмийн жагсаалт ({rules.length})</h3>
        <div className="space-y-4">
          {rules.map((rule, index) => (
            <div
              key={rule.id}
              className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                {index + 1}
              </div>
              <div className="flex-1 space-y-1">
                <div className="text-gray-900">{rule.title}</div>
                <p className="text-gray-600">{rule.description}</p>
                {rule.isNew && (
                  <span className="inline-block px-2 py-1 bg-red-500 text-white text-xs rounded">
                    ШИНЭ
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(rule.id)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (confirm('Устгахдаа итгэлтэй байна уу?')) {
                      deleteRule(rule.id);
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
          {rules.length === 0 && (
            <p className="text-center text-gray-500 py-8">Дүрэм байхгүй байна</p>
          )}
        </div>
      </Card>
    </div>
  );
}
