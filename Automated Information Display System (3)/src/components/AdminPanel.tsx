import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScheduleAdmin } from './admin/ScheduleAdmin';
import { ClubsAdmin } from './admin/ClubsAdmin';
import { PsychologistAdmin } from './admin/PsychologistAdmin';
import { MenuAdmin } from './admin/MenuAdmin';
import { RulesAdmin } from './admin/RulesAdmin';
import { EventsAdmin } from './admin/EventsAdmin';

export function AdminPanel() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-blue-900 mb-2">Админ самбар</h1>
        <p className="text-gray-600">Бүх мэдээллийг удирдах</p>
      </div>

      <Tabs defaultValue="schedule" className="w-full">
        <TabsList className="grid w-full grid-cols-6 mb-8">
          <TabsTrigger value="schedule">Хуваарь</TabsTrigger>
          <TabsTrigger value="clubs">Дугуйлан</TabsTrigger>
          <TabsTrigger value="psychologist">Сэтгэлзүйч</TabsTrigger>
          <TabsTrigger value="menu">Хоолны цэс</TabsTrigger>
          <TabsTrigger value="rules">Дүрэм</TabsTrigger>
          <TabsTrigger value="events">Эвент</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule">
          <ScheduleAdmin />
        </TabsContent>

        <TabsContent value="clubs">
          <ClubsAdmin />
        </TabsContent>

        <TabsContent value="psychologist">
          <PsychologistAdmin />
        </TabsContent>

        <TabsContent value="menu">
          <MenuAdmin />
        </TabsContent>

        <TabsContent value="rules">
          <RulesAdmin />
        </TabsContent>

        <TabsContent value="events">
          <EventsAdmin />
        </TabsContent>
      </Tabs>
    </div>
  );
}