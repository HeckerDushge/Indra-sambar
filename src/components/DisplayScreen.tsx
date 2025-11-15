import { useState, useEffect } from 'react';
import { ScheduleDisplay } from './displays/ScheduleDisplay';
import { ClubsDisplay } from './displays/ClubsDisplay';
import { PsychologistDisplay } from './displays/PsychologistDisplay';
import { MenuDisplay } from './displays/MenuDisplay';
import { RulesDisplay } from './displays/RulesDisplay';
import { EventsDisplay } from './displays/EventsDisplay';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Pause, Play } from 'lucide-react';
import zurag from './bb.png'

type Tab = 'schedule' | 'clubs' | 'psychologist' | 'menu' | 'rules' | 'events';

export function DisplayScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('schedule');
  const [autoRotate, setAutoRotate] = useState(true);
  const [progress, setProgress] = useState(0);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'schedule', label: 'Хичээлийн хуваарь' },
    { id: 'clubs', label: 'Дугуйлан' },
    { id: 'psychologist', label: 'Сэтгэлзүйч' },
    { id: 'menu', label: 'Хоолны цэс' },
    { id: 'rules', label: 'Дүрэм' },
    { id: 'events', label: 'Эвент' },
  ];

  const ROTATION_INTERVAL = 20000; // 20 seconds

  // Progress bar animation
  useEffect(() => {
    if (!autoRotate) {
      setProgress(0);
      return;
    }

    setProgress(0);
    const startTime = Date.now();
    
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / ROTATION_INTERVAL) * 100, 100);
      setProgress(newProgress);
    }, 50);

    return () => clearInterval(progressInterval);
  }, [activeTab, autoRotate]);

  // Auto-rotate tabs
  useEffect(() => {
    if (!autoRotate) return;

    const interval = setInterval(() => {
      setActiveTab((current) => {
        const currentIndex = tabs.findIndex((t) => t.id === current);
        const nextIndex = (currentIndex + 1) % tabs.length;
        return tabs[nextIndex].id;
      });
    }, ROTATION_INTERVAL);

    return () => clearInterval(interval);
  }, [autoRotate]);

  const handleTabClick = (tabId: Tab) => {
    setActiveTab(tabId);
  };

  const toggleAutoRotate = () => {
    setAutoRotate(!autoRotate);
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden">
      {/* Header */}
      <div className="bg-white shadow-lg border-b-4 border-blue-600">
        <div className="container mx-auto px-8 py-4">
          <div className="flex items-center justify-between mb-3">
            {/* Logo */}
            <div className="w-32 h-22 bg-gray-0 rounded-lg flex items-center justify-center overflow-hidden">
              <ImageWithFallback
                src={zurag}
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Title */}
            <h1 className="text-center text-blue-900 flex-1">Сургуулийн мэдээллийн самбар</h1>

            {/* Spacer for balance */}
            <div className="w-40"></div>
          </div>
          
          {/* Navigation Tabs */}
          <div className="flex justify-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`px-6 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          {/* Progress bar and Auto-rotate toggle */}
          <div className="mt-3 flex items-center gap-3">
            {/* Progress bar */}
            {autoRotate && (
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full transition-all duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            )}
            
            {/* Auto-rotate toggle button */}
            <button
              onClick={toggleAutoRotate}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all whitespace-nowrap ${
                autoRotate
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-600 text-white hover:bg-gray-700'
              }`}
            >
              {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {autoRotate ? 'Зогсоох' : 'Үргэлжлүүлэх'}
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="h-[calc(100vh-200px)] overflow-auto">
        <div className="container mx-auto px-8 py-8">
          {activeTab === 'schedule' && <ScheduleDisplay />}
          {activeTab === 'clubs' && <ClubsDisplay />}
          {activeTab === 'psychologist' && <PsychologistDisplay />}
          {activeTab === 'menu' && <MenuDisplay />}
          {activeTab === 'rules' && <RulesDisplay />}
          {activeTab === 'events' && <EventsDisplay />}
        </div>
      </div>
    </div>
  );
}