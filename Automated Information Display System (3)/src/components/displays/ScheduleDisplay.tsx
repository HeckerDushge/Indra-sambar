import { useState } from 'react';
import { useData } from '../DataContext';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Badge } from '../ui/badge';

export function ScheduleDisplay() {
  const { schedules } = useData();
  const [selectedGrade, setSelectedGrade] = useState<string>('all');

  // Check if there's an all-grades schedule
  const allGradesSchedule = schedules.find(s => s.isAllGrades);
  
  // Get individual grade schedules
  const gradeSchedules = schedules.filter(s => !s.isAllGrades);

  // Get unique grades
  const grades = ['all', ...new Set(gradeSchedules.map(s => s.grade))];

  // Filter schedules by grade
  const filteredSchedules = selectedGrade === 'all' 
    ? gradeSchedules 
    : gradeSchedules.filter(s => s.grade === selectedGrade);

  // Show all-grades schedule if it exists
  const displaySchedule = allGradesSchedule || (filteredSchedules.length > 0 ? filteredSchedules[0] : null);

  if (schedules.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Хичээлийн хуваарь байхгүй байна</p>
      </div>
    );
  }

  // If there's an all-grades schedule, show only that
  if (allGradesSchedule) {
    return (
      <div className="space-y-6">
        <div className="relative bg-white rounded-xl shadow-xl overflow-hidden">
          {allGradesSchedule.isNew && (
            <Badge className="absolute top-4 right-4 z-10 bg-red-500 text-white px-4 py-2">
              ШИНЭ
            </Badge>
          )}
          <div className="p-4">
            <h3 className="text-center text-blue-900 mb-4">Хичээлийн хуваарь</h3>
            <div className="w-full flex justify-center">
              <ImageWithFallback
                src={allGradesSchedule.imageUrl}
                alt="Хичээлийн хуваарь"
                className="w-full h-auto object-contain"
                style={{ maxHeight: 'calc(100vh - 300px)' }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Otherwise show grade-specific schedules
  return (
    <div className="space-y-6">
      {/* Grade Filter */}
      {grades.length > 1 && (
        <div className="flex justify-center gap-3 flex-wrap">
          {grades.map((grade) => (
            <button
              key={grade}
              onClick={() => setSelectedGrade(grade)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedGrade === grade
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
              }`}
            >
              {grade === 'all' ? 'Бүх анги' : `${grade}-р анги`}
            </button>
          ))}
        </div>
      )}

      {/* Schedule Image */}
      {displaySchedule && (
        <div className="relative bg-white rounded-xl shadow-xl overflow-hidden">
          {displaySchedule.isNew && (
            <Badge className="absolute top-4 right-4 z-10 bg-red-500 text-white px-4 py-2">
              ШИНЭ
            </Badge>
          )}
          <div className="p-4">
            <h3 className="text-center text-blue-900 mb-4">
              {displaySchedule.grade}-р ангийн хуваарь
            </h3>
            <div className="w-full flex justify-center">
              <ImageWithFallback
                src={displaySchedule.imageUrl}
                alt={`${displaySchedule.grade}-р ангийн хуваарь`}
                className="w-full h-auto object-contain"
                style={{ maxHeight: 'calc(100vh - 300px)' }}
              />
            </div>
          </div>
        </div>
      )}

      {!displaySchedule && (
        <div className="text-center py-10">
          <p className="text-gray-500">Хуваарь олдсонгүй</p>
        </div>
      )}
    </div>
  );
}