
import React from 'react';
import AdminPanelContainer from '@/components/admin/AdminPanelContainer';
import { Skeleton } from '@/components/ui/skeleton';

export const UserDetailsLoading: React.FC = () => {
  return (
    <AdminPanelContainer title="Chargement...">
      <div className="space-y-8 animate-pulse">
        {/* Header skeleton */}
        <div className="space-y-4">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-8 w-64" />
        </div>
        
        {/* Content skeleton */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left column */}
          <div className="md:w-1/4 space-y-4">
            <Skeleton className="h-64 w-full rounded-lg" />
          </div>
          
          {/* Right column */}
          <div className="md:w-3/4">
            <div className="space-y-4">
              <div className="flex space-x-4">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
              </div>
              <Skeleton className="h-64 w-full rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </AdminPanelContainer>
  );
};
