import React from 'react';
import { User } from '../../types/user';
import { Edit2, Trash2, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '../ui/Button';

export type SortField = keyof User;
export type SortOrder = 'asc' | 'desc';

interface UserTableProps {
  users: User[];
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
  onEdit: (user: User) => void;
  onDelete: (id: number | string) => void;
}

export const UserTable: React.FC<UserTableProps> = ({
  users,
  sortField,
  sortOrder,
  onSort,
  onEdit,
  onDelete,
}) => {
  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) return <ArrowUpDown size={14} className="text-gray-400" />;
    return sortOrder === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />;
  };

  const thClass = "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-50 transition-colors";

  return (
    <div className="overflow-x-auto shadow ring-1 ring-black ring-opacity-5 rounded-lg bg-white">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className={thClass} onClick={() => onSort('id')}>
              <div className="flex items-center gap-1">ID {renderSortIcon('id')}</div>
            </th>
            <th className={thClass} onClick={() => onSort('firstName')}>
              <div className="flex items-center gap-1">First Name {renderSortIcon('firstName')}</div>
            </th>
            <th className={thClass} onClick={() => onSort('lastName')}>
              <div className="flex items-center gap-1">Last Name {renderSortIcon('lastName')}</div>
            </th>
            <th className={thClass} onClick={() => onSort('email')}>
              <div className="flex items-center gap-1">Email {renderSortIcon('email')}</div>
            </th>
            <th className={thClass} onClick={() => onSort('department')}>
              <div className="flex items-center gap-1">Department {renderSortIcon('department')}</div>
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-8 text-center text-gray-500 text-sm">
                No users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.firstName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.lastName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {user.department}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => onEdit(user)}
                      className="text-blue-600 hover:text-blue-900 hover:bg-blue-50"
                      aria-label={`Edit ${user.firstName}`}
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) {
                          onDelete(user.id);
                        }
                      }}
                      className="text-red-600 hover:text-red-900 hover:bg-red-50"
                      aria-label={`Delete ${user.firstName}`}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
