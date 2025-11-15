import { useData } from '../DataContext';
import { Card } from '../ui/card';

export function MenuDisplay() {
  const { menuItems } = useData();

  // Get current week number
  const getCurrentWeekNumber = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const diff = now.getTime() - start.getTime();
    const oneWeek = 1000 * 60 * 60 * 24 * 7;
    return Math.ceil(diff / oneWeek);
  };

  const currentWeek = getCurrentWeekNumber();
  const activeMenuType: '1' | '2' = [1, 3, 5, 7].includes(currentWeek % 8) ? '1' : '2';

  const days = ['Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба', 'Ням'];

  // Get menu items for each type and grade level
  const getMenuItems = (menuType: '1' | '2', gradeLevel: 'elementary' | 'high') => {
    return menuItems.filter(item => item.menuType === menuType && item.gradeLevel === gradeLevel);
  };

  const menu1Elementary = getMenuItems('1', 'elementary');
  const menu1High = getMenuItems('1', 'high');
  const menu2Elementary = getMenuItems('2', 'elementary');
  const menu2High = getMenuItems('2', 'high');

  const MenuTable = ({ 
    items, 
    title, 
    isActive 
  }: { 
    items: typeof menuItems; 
    title: string; 
    isActive?: boolean;
  }) => (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <h4 className="text-blue-900">{title}</h4>
        {isActive && (
          <span className="px-2 py-1 bg-green-500 text-white rounded-full text-xs">
            Одоогийн долоо хоног
          </span>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-gradient-to-r from-orange-600 to-red-600 text-white">
            <tr>
              <th className="px-3 py-2 text-left border border-orange-700">Өдөр</th>
              <th className="px-3 py-2 text-left border border-orange-700">Хоол</th>
              <th className="px-3 py-2 text-left border border-orange-700">Шөл</th>
              <th className="px-3 py-2 text-left border border-orange-700">2-р хоол</th>
              <th className="px-3 py-2 text-left border border-orange-700">Уух зүйлс</th>
            </tr>
          </thead>
          <tbody>
            {days.map((day, index) => {
              const menuItem = items.find(item => item.day === day);
              return (
                <tr
                  key={day}
                  className={index % 2 === 0 ? 'bg-white' : 'bg-orange-50'}
                >
                  <td className="px-3 py-2 border border-gray-300 text-gray-900">{day}</td>
                  <td className="px-3 py-2 border border-gray-300 text-gray-700">
                    {menuItem?.mainDish || '-'}
                  </td>
                  <td className="px-3 py-2 border border-gray-300 text-gray-700">
                    {menuItem?.soup || '-'}
                  </td>
                  <td className="px-3 py-2 border border-gray-300 text-gray-700">
                    {menuItem?.secondDish || '-'}
                  </td>
                  <td className="px-3 py-2 border border-gray-300 text-gray-700">
                    {menuItem?.drinks || '-'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  if (menuItems.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Хоолны цэсний мэдээлэл байхгүй байна</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-blue-900 mb-1">7 хоногийн хоолны цэс</h2>
        <p className="text-gray-600 text-sm">
          Одоогийн долоо хоног: {currentWeek % 8}-р ({activeMenuType === '1' ? '1-р цэс' : '2-р цэс'})
        </p>
      </div>

      {/* Menu 1 */}
      <Card className="p-4">
        <h3 className="text-blue-900 mb-3">1-р цэс (1, 3, 5, 7-р долоо хоног)</h3>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <MenuTable 
            items={menu1Elementary} 
            title="Бага анги" 
            isActive={activeMenuType === '1'}
          />
          <MenuTable 
            items={menu1High} 
            title="Ахлах анги" 
            isActive={activeMenuType === '1'}
          />
        </div>
      </Card>

      {/* Menu 2 */}
      <Card className="p-4">
        <h3 className="text-blue-900 mb-3">2-р цэс (2, 4, 6-р долоо хоног)</h3>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <MenuTable 
            items={menu2Elementary} 
            title="Бага анги" 
            isActive={activeMenuType === '2'}
          />
          <MenuTable 
            items={menu2High} 
            title="Ахлах анги" 
            isActive={activeMenuType === '2'}
          />
        </div>
      </Card>
    </div>
  );
}