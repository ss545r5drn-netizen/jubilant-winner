'use client';

import { useState } from 'react';
import { TrackingEntry } from '@/types';
import { generateId } from '@/lib/utils';

interface TrackingFormProps {
  personId: string;
  onSave: (entry: TrackingEntry) => void;
  onCancel: () => void;
}

export default function TrackingForm({ personId, onSave, onCancel }: TrackingFormProps) {
  const [formData, setFormData] = useState({
    location: '',
    activity: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const entry: TrackingEntry = {
      id: generateId(),
      personId,
      location: formData.location,
      activity: formData.activity,
      timestamp: new Date().toISOString(),
      notes: formData.notes || undefined,
    };
    
    onSave(entry);
    setFormData({ location: '', activity: '', notes: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 space-y-4">
      <h3 className="text-xl font-bold text-gray-900 mb-4">إضافة سجل تتبع جديد</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          الموقع <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل الموقع"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          النشاط <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={formData.activity}
          onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل النشاط"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">ملاحظات</label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={2}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          placeholder="ملاحظات إضافية"
        />
      </div>
      
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          إضافة
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
}
