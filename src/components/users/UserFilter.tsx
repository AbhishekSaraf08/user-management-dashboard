import React, { useState, useRef, useEffect } from 'react';
import { Filter } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export interface FilterState {
  firstName: string;
  lastName: string;
  email: string;
  department: string;
}

interface UserFilterProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export const UserFilter: React.FC<UserFilterProps> = ({ filters, onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleApply = () => {
    onFilterChange(localFilters);
    setIsOpen(false);
  };

  const handleClear = () => {
    const cleared = { firstName: '', lastName: '', email: '', department: '' };
    setLocalFilters(cleared);
    onFilterChange(cleared);
    setIsOpen(false);
  };

  const activeFiltersCount = Object.values(filters).filter((val) => val !== '').length;

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <Button
        variant="secondary"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2"
      >
        <Filter size={16} />
        Filter
        {activeFiltersCount > 0 && (
          <span className="ml-1 inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {activeFiltersCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-72 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
          <div className="p-4 space-y-4">
            <h3 className="text-sm font-medium text-gray-900">Filter Users</h3>
            
            <Input
              label="First Name"
              value={localFilters.firstName}
              onChange={(e) => setLocalFilters({ ...localFilters, firstName: e.target.value })}
              placeholder="e.g. John"
            />
            <Input
              label="Last Name"
              value={localFilters.lastName}
              onChange={(e) => setLocalFilters({ ...localFilters, lastName: e.target.value })}
              placeholder="e.g. Doe"
            />
            <Input
              label="Email"
              value={localFilters.email}
              onChange={(e) => setLocalFilters({ ...localFilters, email: e.target.value })}
              placeholder="e.g. john@example.com"
            />
            <Input
              label="Department"
              value={localFilters.department}
              onChange={(e) => setLocalFilters({ ...localFilters, department: e.target.value })}
              placeholder="e.g. Engineering"
            />

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <Button size="sm" variant="ghost" onClick={handleClear}>
                Clear
              </Button>
              <Button size="sm" onClick={handleApply}>
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
