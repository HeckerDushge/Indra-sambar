import { useState, useEffect } from 'react';
import { useData } from '../DataContext';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { QRCodeSVG } from 'qrcode.react';
import { Phone } from 'lucide-react';

export function PsychologistDisplay() {
  const { psychologistSlots } = useData();
  const [phoneNumber, setPhoneNumber] = useState('');

  // Load phone number from localStorage
  useEffect(() => {
    const savedPhone = localStorage.getItem('psychologistPhone');
    if (savedPhone) {
      setPhoneNumber(savedPhone);
    }
  }, []);

  // Group slots by day
  const slotsByDay = psychologistSlots.reduce((acc, slot) => {
    if (!acc[slot.day]) {
      acc[slot.day] = [];
    }
    acc[slot.day].push(slot);
    return acc;
  }, {} as Record<string, typeof psychologistSlots>);

  const days = ['Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан'];

  if (psychologistSlots.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Сэтгэлзүйчийн цагийн мэдээлэл байхгүй байна</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-blue-900 mb-1">Сэтгэлзүйчийн зөвлөгөө</h2>
        <p className="text-gray-600 text-sm">Нээлттэй цагуудыг сонгон бүртгүүлнэ үү</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Schedule */}
        <div className="lg:col-span-2 space-y-3">
          {days.map((day) => (
            <Card key={day} className="p-4">
              <h4 className="text-blue-900 mb-3">{day} гараг</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {slotsByDay[day]?.map((slot) => (
                  <div
                    key={slot.id}
                    className={`p-2 rounded-lg border-2 text-center relative text-sm ${
                      slot.available
                        ? 'bg-green-50 border-green-500 text-green-900'
                        : 'bg-gray-100 border-gray-300 text-gray-500'
                    }`}
                  >
                    {slot.isNew && (
                      <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1">
                        ШИНЭ
                      </Badge>
                    )}
                    <div>{slot.timeFrom} - {slot.timeTo}</div>
                    <div className="text-xs mt-1">
                      {slot.available ? 'Нээлттэй' : 'Захиалсан'}
                    </div>
                  </div>
                ))}
                {(!slotsByDay[day] || slotsByDay[day].length === 0) && (
                  <div className="col-span-full text-center text-gray-400 py-2 text-sm">
                    Цаг байхгүй
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Contact Info & QR Code */}
        <div className="lg:col-span-1">
          <Card className="p-4 text-center space-y-4">
            <h4 className="text-blue-900">Холбоо барих</h4>
            
            {/* Phone Number */}
            {phoneNumber && (
              <div className="flex items-center justify-center gap-2 text-gray-700 p-2 bg-blue-50 rounded-lg text-sm">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>{phoneNumber}</span>
              </div>
            )}
            
            {/* QR Code */}
            <div>
              <p className="text-gray-600 text-sm mb-2">Бүртгүүлэх QR код</p>
              <div className="flex justify-center">
                <div className="bg-white p-3 rounded-lg shadow-inner">
                  <QRCodeSVG 
                    value={phoneNumber || 'https://example.com/psychologist-booking'} 
                    size={140}
                  />
                </div>
              </div>
              <p className="text-gray-500 text-xs mt-2">QR кодыг уншуулж бүртгүүлнэ үү</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}