
import React from 'react';
import { Link } from 'react-router-dom';

type PageHeaderProps = {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
};

export const PageHeader: React.FC<PageHeaderProps> = ({ 
  title, 
  description,
  action
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-4 border-b">
      <div>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-fitness-blue to-fitness-blue-dark bg-clip-text text-transparent">{title}</h1>
        {description && (
          <div className="text-muted-foreground mt-1">{description}</div>
        )}
      </div>
      {action && <div className="mt-4 sm:mt-0 flex space-x-2">{action}</div>}
    </div>
  );
};
