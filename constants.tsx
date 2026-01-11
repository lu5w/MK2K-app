
import React from 'react';
import { HabitKey, StageInfo } from './types';

export const HABITS: { key: HabitKey; label: string; icon: string; description: string }[] = [
  { key: 'gym', label: 'الجيم', icon: '💪', description: 'الذهاب للنادي الرياضي' },
  { key: 'smoking', label: 'بدون تدخين', icon: '🚭', description: 'عدم التدخين طوال اليوم' },
  { key: 'water', label: 'شرب الماء', icon: '💧', description: 'شرب 3 لتر من الماء' },
  { key: 'sleep', label: 'نوم مبكر', icon: '🌙', description: 'النوم قبل الساعة 11 مساءً' },
  { key: 'self_dev', label: 'تطوير الذات', icon: '📚', description: 'قراءة أو تعلم مهارة جديدة' },
];

export const STAGES: StageInfo[] = [
  { name: 'التأسيس', duration: '3 أشهر', goal: 'بناء الروتين الأساسي', color: 'bg-blue-500' },
  { name: 'البناء', duration: '3 أشهر', goal: 'زيادة الكثافة والتحمل', color: 'bg-green-500' },
  { name: 'التحول', duration: '3 أشهر', goal: 'تحويل العادات لنمط حياة', color: 'bg-purple-500' },
  { name: 'التثبيت', duration: '3 أشهر', goal: 'الحفاظ والتحسين المستمر', color: 'bg-orange-500' },
];

export const MOCK_COMMUNITY_USERS = [
  { id: '1', name: 'أحمد محمد', streak: 45, commitment: 95 },
  { id: '2', name: 'سارة خالد', streak: 12, commitment: 80 },
  { id: '3', name: 'يوسف علي', streak: 88, commitment: 98 },
  { id: '4', name: 'نورة حسن', streak: 5, commitment: 65 },
  { id: '5', name: 'عبدالله فهد', streak: 23, commitment: 75 },
];
