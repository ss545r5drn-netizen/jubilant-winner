'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Person, TrackingEntry } from '@/types';
import { storage } from '@/lib/storage';
import { getStatusColor, getStatusLabel, formatDate } from '@/lib/utils';
import TrackingHistory from '@/components/TrackingHistory';
import TrackingForm from '@/components/TrackingForm';
import PersonForm from '@/components/PersonForm';
import Link from 'next/link';

export default function PersonDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [person, setPerson] = useState<Person | null>(null);
  const [trackingEntries, setTrackingEntries] = useState<TrackingEntry[]>([]);
  const [showTrackingForm, setShowTrackingForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);

  useEffect(() => {
    loadData();
  }, [params.id]);

  const loadData = () => {
    const id = params.id as string;
    const personData = storage.getPerson(id);
    if (personData) {
      setPerson(personData);
      setTrackingEntries(storage.getPersonTracking(id));
    }
  };

  const handleSaveTracking = (entry: TrackingEntry) => {
    storage.addTrackingEntry(entry);
    
    if (person) {
      const updatedPerson = {
        ...person,
        currentLocation: entry.location,
        updatedAt: new Date().toISOString(),
      };
      storage.savePerson(updatedPerson);
    }
    
    loadData();
    setShowTrackingForm(false);
  };

  const handleDeleteTracking = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا السجل؟')) {
      storage.deleteTrackingEntry(id);
      loadData();
    }
  };

  const handleSavePerson = (updatedPerson: Person) => {
    storage.savePerson(updatedPerson);
    loadData();
    setShowEditForm(false);
  };

  const handleDeletePerson = () => {
    if (confirm('هل أنت متأكد من حذف هذا الشخص وجميع سجلاته؟')) {
      storage.deletePerson(params.id as string);
      router.push('/');
    }
  };

  if (!person) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">الشخص غير موجود</h2>
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          العودة للقائمة
        </Link>

        {/* Person Info Card */}
        {!showEditForm ? (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-start gap-6 mb-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
                  {person.avatar ? (
                    <img src={person.avatar} alt={person.name} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    person.name.charAt(0).toUpperCase()
                  )}
                </div>
                <div className={`absolute bottom-0 right-0 w-6 h-6 rounded-full border-4 border-white ${getStatusColor(person.status)}`}></div>
              </div>
              
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{person.name}</h1>
                <p className="text-lg text-gray-600 mb-4">{getStatusLabel(person.status)}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {person.phone && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>{person.phone}</span>
                    </div>
                  )}
                  
                  {person.email && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span>{person.email}</span>
                    </div>
                  )}
                  
                  {person.currentLocation && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{person.currentLocation}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>آخر تحديث: {formatDate(person.updatedAt)}</span>
                  </div>
                </div>
                
                {person.notes && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-700 mb-1">ملاحظات:</p>
                    <p className="text-gray-600">{person.notes}</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex gap-3 pt-4 border-t">
              <button
                onClick={() => setShowEditForm(true)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                تعديل المعلومات
              </button>
              <button
                onClick={handleDeletePerson}
                className="bg-red-50 hover:bg-red-100 text-red-600 px-6 py-3 rounded-lg font-medium transition-colors"
              >
                حذف الشخص
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-8">
            <PersonForm
              person={person}
              onSave={handleSavePerson}
              onCancel={() => setShowEditForm(false)}
            />
          </div>
        )}

        {/* Tracking Section */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">سجل التتبع</h2>
          <button
            onClick={() => setShowTrackingForm(!showTrackingForm)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            إضافة سجل جديد
          </button>
        </div>

        {showTrackingForm && (
          <div className="mb-6">
            <TrackingForm
              personId={person.id}
              onSave={handleSaveTracking}
              onCancel={() => setShowTrackingForm(false)}
            />
          </div>
        )}

        <TrackingHistory
          entries={trackingEntries}
          onDelete={handleDeleteTracking}
        />
      </div>
    </div>
  );
}
