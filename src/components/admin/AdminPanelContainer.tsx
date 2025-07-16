
import React, { ReactNode } from "react";

interface AdminPanelContainerProps {
  title: string;
  children: ReactNode;
}

const AdminPanelContainer: React.FC<AdminPanelContainerProps> = ({
  title,
  children
}) => {
  return (
    <div className="p-6 lg:p-8 space-y-6 bg-gray-50">
      <div className="flex items-center space-x-3 mb-2">
        <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-blue-800 rounded-full"></div>
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      <p className="text-gray-600 max-w-3xl">
        Administrez efficacement votre équipe et vos ressources grâce à cette interface dédiée.
      </p>
      <div className="mt-6">
        {children}
      </div>
    </div>
  );
};

export default AdminPanelContainer;
