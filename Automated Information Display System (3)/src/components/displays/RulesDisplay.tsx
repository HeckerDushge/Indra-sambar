import { useData } from '../DataContext';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

export function RulesDisplay() {
  const { rules } = useData();

  if (rules.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Дүрмийн мэдээлэл байхгүй байна</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-blue-900 mb-2">Сурагчийн дүрэм</h2>
        <p className="text-gray-600">Дараах дүрмүүдийг дагаж мөрдөнө үү</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rules.map((rule, index) => (
          <Card key={rule.id} className="p-6 hover:shadow-xl transition-shadow relative">
            {rule.isNew && (
              <Badge className="absolute top-4 right-4 bg-red-500 text-white">
                ШИНЭ
              </Badge>
            )}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-blue-900">{rule.title}</h3>
                <p className="text-gray-700">{rule.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
