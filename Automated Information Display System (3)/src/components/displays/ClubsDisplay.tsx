import { useMemo } from 'react';
import { useData } from '../DataContext';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

export function ClubsDisplay() {
  const { clubs } = useData();

  // Get current day of week in Mongolian
  const getCurrentDay = () => {
    const days = ['Ням', 'Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба'];
    const today = new Date().getDay();
    return days[today];
  };

  const currentDay = getCurrentDay();

  // Filter clubs by current day
  const todaysClubs = useMemo(() => {
    return clubs.filter(club => club.dayOfWeek === currentDay);
  }, [clubs, currentDay]);

  if (clubs.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Дугуйлангийн мэдээлэл байхгүй байна</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Current Day Header */}
      <div className="text-center">
        <h2 className="text-blue-900 mb-2">{currentDay} гарагийн дугуйлангууд</h2>
        <p className="text-gray-600">Өнөөдөр явагдах дугуйлангийн хичээлүүд</p>
      </div>

      {/* Clubs Grid */}
      {todaysClubs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {todaysClubs.map((club) => (
            <Card key={club.id} className="p-6 hover:shadow-xl transition-shadow relative">
              {club.isNew && (
                <Badge className="absolute top-4 right-4 bg-red-500 text-white">
                  ШИНЭ
                </Badge>
              )}
              <div className="space-y-3">
                <h3 className="text-blue-900">{club.name}</h3>
                <div className="space-y-2 text-gray-700">
                  <div className="flex items-start gap-2">
                    <span className="text-gray-500 min-w-[80px]">Төрөл:</span>
                    <span>{club.type}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-gray-500 min-w-[80px]">Кабинет:</span>
                    <span>{club.cabinet}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-gray-500 min-w-[80px]">Хуваарь:</span>
                    <span>{club.schedule}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-gray-500 min-w-[80px]">Багш:</span>
                    <span>{club.teacher}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-500">{currentDay} гарагт орох дугуйлан байхгүй байна</p>
        </div>
      )}
    </div>
  );
}
