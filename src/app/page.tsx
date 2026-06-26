"use client";

import React, { useState, useMemo } from 'react';
import { useUsers } from '../hooks/useUsers';
import { User } from '../types/user';
import { UserTable, SortField, SortOrder } from '../components/users/UserTable';
import { UserFilter, FilterState } from '../components/users/UserFilter';
import { UserForm } from '../components/users/UserForm';
import { Pagination } from '../components/ui/Pagination';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Plus, Search, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const { users, loading, error, addUser, updateUser, deleteUser } = useUsers();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Local state to keep track of search queries, column filters, and sorting criteria
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
  });
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // This pipeline processes the users list (searches, filters, and sorts them)
  // It recalculates automatically whenever the users list or any filter changes.
  const processedUsers = useMemo(() => {
    let result = [...users];

    // Look for search matches across first name, last name, email, and department fields
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (u) =>
          u.firstName.toLowerCase().includes(q) ||
          u.lastName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.department.toLowerCase().includes(q)
      );
    }

    // Filter list by individual columns (like searching for a specific department)
    if (filters.firstName) {
      result = result.filter((u) => u.firstName.toLowerCase().includes(filters.firstName.toLowerCase()));
    }
    if (filters.lastName) {
      result = result.filter((u) => u.lastName.toLowerCase().includes(filters.lastName.toLowerCase()));
    }
    if (filters.email) {
      result = result.filter((u) => u.email.toLowerCase().includes(filters.email.toLowerCase()));
    }
    if (filters.department) {
      result = result.filter((u) => u.department.toLowerCase().includes(filters.department.toLowerCase()));
    }

    // Sort the results alphabetically (for strings) or numerically (for IDs)
    result.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });

    return result;
  }, [users, searchQuery, filters, sortField, sortOrder]);

  // Extract only the users that fit on the current page (e.g. index 0 to 10 for Page 1)
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedUsers.slice(start, start + pageSize);
  }, [processedUsers, currentPage, pageSize]);

  // Handle clicking on table headers to toggle sorting field/order
  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleOpenAdd = () => {
    setEditingUser(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: Omit<User, 'id'> | User) => {
    setIsSubmitting(true);
    let success = false;
    if ('id' in data) {
      success = await updateUser(data as User);
    } else {
      success = await addUser(data);
    }
    setIsSubmitting(false);
    
    if (success) {
      setIsModalOpen(false);
    }
  };

  const handleOpenDelete = (user: User) => {
    setDeletingUser(user);
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser) return;
    setIsDeleting(true);
    await deleteUser(deletingUser.id);
    setIsDeleting(false);
    setDeletingUser(null);
  };

  // If filters shrink the search results, automatically move back to the last valid page
  const totalPages = Math.ceil(processedUsers.length / pageSize) || 1;
  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(totalPages);
  }


  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">User Management</h1>
            <Button onClick={handleOpenAdd} className="flex items-center gap-2 shadow-sm">
              <Plus size={18} />
              Add User
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-md flex items-start gap-3">
            <AlertCircle className="text-red-500 mt-0.5" size={20} />
            <div>
              <h3 className="text-sm font-medium text-red-800">Error Loading Data</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        )}

        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="relative w-full sm:max-w-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pb-0 pt-0 !py-2"
              aria-label="Global search"
            />
          </div>
          <UserFilter filters={filters} onFilterChange={setFilters} />
        </div>

        {loading && users.length === 0 ? (
          <div className="flex justify-center items-center h-64 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="flex flex-col bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <UserTable
              users={paginatedUsers}
              sortField={sortField}
              sortOrder={sortOrder}
              onSort={handleSort}
              onEdit={handleOpenEdit}
              onDelete={handleOpenDelete}
            />
            <Pagination
              currentPage={currentPage}
              totalItems={processedUsers.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setCurrentPage(1);
              }}
            />
          </div>
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => !isSubmitting && setIsModalOpen(false)}
          title={editingUser ? 'Edit User' : 'Add New User'}
        >
          <UserForm
            initialData={editingUser}
            onSubmit={handleSubmit}
            onCancel={() => setIsModalOpen(false)}
            isLoading={isSubmitting}
          />
        </Modal>

        <Modal
          isOpen={deletingUser !== null}
          onClose={() => !isDeleting && setDeletingUser(null)}
          title="Delete User"
        >
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Are you sure you want to delete <span className="font-semibold text-gray-900">{deletingUser?.firstName} {deletingUser?.lastName}</span>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => setDeletingUser(null)} 
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button 
                type="button" 
                variant="danger" 
                onClick={handleConfirmDelete} 
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Delete User'}
              </Button>
            </div>
          </div>
        </Modal>
      </main>
    </div>
  );
}
