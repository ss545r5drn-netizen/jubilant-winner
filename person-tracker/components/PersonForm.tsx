'use client';

import { useState } from 'react';
import { Person } from '@/types';
import { generateId } from '@/lib/utils';

interface PersonFormProps {
  person?: Person;
  onSave: (person: Person) => void;
  onCancel: () => void;
}

export default function PersonForm({ person, onSave, onCancel }: PersonFormProps) {
  const [formData, setFormData] = useState<Partial<Person>>(
    person || {
      name: '',
      phone: '',
      email: '',
      status: 'active',
      currentLocation: '',
      notes: '',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const now = new Date().toISOString();
    const personData: Person = {
      id: person?.id || generateId(),
      name: formData.name || '',
      phone: formData.phone,
      email: formData.email,
      status: formData.status || 'active',
      currentLocation: formData.currentLocation,
      notes: formData.notes,
      createdAt: person?.createdAt || now,
      updatedAt: now,
    };
    
    onSave(personData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        {person ? 'تعديل الشخص' : 'إضافة شخص جديد'}
      </h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          الاسم <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل الاسم"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
        <input
          type="tel"
          value={formData.phone || ''}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل رقم الهاتف"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
        <input
          type="email"
          value={formData.email || ''}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل البريد الإلكتروني"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">الحالة</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as Person['status'] })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="active">نشط</option>
          <option value="inactive">غير نشط</option>
          <option value="away">بعيد</option>
        </select>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">الموقع الحالي</label>
        <input
          type="text"
          value={formData.currentLocation || ''}
          onChange={(e) => setFormData({ ...formData, currentLocation: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل الموقع الحالي"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">ملاحظات</label>
        <textarea
          value={formData.notes || ''}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          placeholder="أدخل ملاحظات إضافية"
        />
      </div>
      
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          حفظ
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
}
