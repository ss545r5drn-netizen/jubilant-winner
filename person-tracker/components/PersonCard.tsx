'use client';

import { Person } from '@/types';
import { getStatusColor, getStatusLabel, formatDate } from '@/lib/utils';
import Link from 'next/link';

interface PersonCardProps {
  person: Person;
  onDelete?: (id: string) => void;
}

export default function PersonCard({ person, onDelete }: PersonCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      <div className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
              {person.avatar ? (
                <img src={person.avatar} alt={person.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                person.name.charAt(0).toUpperCase()
              )}
            </div>
            <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(person.status)}`}></div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 mb-1 truncate">{person.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{getStatusLabel(person.status)}</p>
            
            {person.currentLocation && (
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="truncate">{person.currentLocation}</span>
              </div>
            )}
            
            <p className="text-xs text-gray-400">آخر تحديث: {formatDate(person.updatedAt)}</p>
          </div>
        </div>
        
        <div className="mt-4 flex gap-2">
          <Link 
            href={`/person/${person.id}`}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center"
          >
            عرض التفاصيل
          </Link>
          {onDelete && (
            <button
              onClick={() => onDelete(person.id)}
              className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              حذف
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
