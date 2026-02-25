import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useEnquiry } from '../../context/EnquiryContext';
import { Enquiry } from '../../types';

const EnquiryManagement: React.FC = () => {
    const { enquiries, loading, updateEnquiry, deleteEnquiry, refreshEnquiries, downloadExcel } = useEnquiry();
    const [statusFilter, setStatusFilter] = useState<string>('All');
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
    const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
    const [notes, setNotes] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    // Delete modal state
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);
    const [deletePassword, setDeletePassword] = useState('');
    const [deleteError, setDeleteError] = useState('');
    const [deleting, setDeleting] = useState(false);

    const filteredEnquiries = enquiries
        .filter(e => statusFilter === 'All' || e.status === statusFilter)
        .sort((a, b) => {
            const dateA = new Date(a.createdAt).getTime();
            const dateB = new Date(b.createdAt).getTime();
            return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
        });

    const handleStatusChange = async (id: string, newStatus: Enquiry['status']) => {
        await updateEnquiry(id, { status: newStatus });
        if (selectedEnquiry?.id === id) {
            setSelectedEnquiry(prev => prev ? { ...prev, status: newStatus } : null);
        }
    };

    const handleSaveNotes = async () => {
        if (selectedEnquiry) {
            await updateEnquiry(selectedEnquiry.id, { notes });
            setSelectedEnquiry(prev => prev ? { ...prev, notes } : null);
        }
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        await refreshEnquiries();
        setRefreshing(false);
    };

    const openDetail = (enquiry: Enquiry) => {
        setSelectedEnquiry(enquiry);
        setNotes(enquiry.notes || '');
    };

    const openDeleteModal = (enquiry: Enquiry) => {
        setDeleteTarget(enquiry);
        setDeletePassword('');
        setDeleteError('');
        setDeleteModalOpen(true);
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;

        setDeleting(true);
        setDeleteError('');

        const success = await deleteEnquiry(deleteTarget.id, deletePassword);

        if (success) {
            setDeleteModalOpen(false);
            setDeleteTarget(null);
            setDeletePassword('');
        } else {
            setDeleteError('Invalid password. Please try again.');
        }

        setDeleting(false);
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center h-64">
                    <div className="text-herbal text-lg">Loading enquiries...</div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="font-display text-2xl lg:text-3xl font-bold text-charcoal">
                            Enquiry Management
                        </h1>
                        <p className="text-gray-light mt-1">Manage customer enquiries and messages</p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handleRefresh}
                            disabled={refreshing}
                            className="flex items-center px-4 py-2 bg-white border border-secondary text-charcoal rounded-xl font-medium hover:bg-secondary-light/20 transition-colors disabled:opacity-50"
                        >
                            <svg className={`w-5 h-5 mr-2 ${refreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            {refreshing ? 'Refreshing...' : 'Refresh Data'}
                        </button>
                        <button
                            onClick={downloadExcel}
                            className="flex items-center px-4 py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors shadow-md"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download Excel
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 rounded-xl border border-honey-dark bg-white focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                    >
                        <option value="All">All Status</option>
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Closed">Closed</option>
                    </select>

                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
                        className="px-4 py-2 rounded-xl border border-honey-dark bg-white focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                    </select>
                </div>

                {/* Enquiries Table */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-honey">
                                <tr>
                                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-light">Name</th>
                                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-light">Phone</th>
                                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-light hidden md:table-cell">Email</th>
                                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-light">Service</th>
                                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-light hidden lg:table-cell">Message</th>
                                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-light">Status</th>
                                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-light">Date</th>
                                    <th className="text-left py-4 px-4 text-sm font-medium text-gray-light">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredEnquiries.map((enquiry) => (
                                    <tr key={enquiry.id} className="border-b border-honey-dark last:border-0 hover:bg-honey/30">
                                        <td className="py-4 px-4 text-sm text-charcoal font-medium">{enquiry.name}</td>
                                        <td className="py-4 px-4 text-sm text-gray-light">
                                            <a href={`tel:${enquiry.phone}`} className="hover:text-herbal">{enquiry.phone}</a>
                                        </td>
                                        <td className="py-4 px-4 text-sm text-gray-light hidden md:table-cell">
                                            {enquiry.email || '-'}
                                        </td>
                                        <td className="py-4 px-4 text-sm text-gray-light">{enquiry.service}</td>
                                        <td className="py-4 px-4 text-sm text-gray-light hidden lg:table-cell max-w-xs truncate">
                                            {enquiry.message}
                                        </td>
                                        <td className="py-4 px-4">
                                            <select
                                                value={enquiry.status}
                                                onChange={(e) => handleStatusChange(enquiry.id, e.target.value as Enquiry['status'])}
                                                className={`px-2 py-1 rounded-full text-xs font-medium border-0 cursor-pointer ${enquiry.status === 'New' ? 'bg-green-100 text-green-700' :
                                                    enquiry.status === 'Contacted' ? 'bg-yellow-100 text-yellow-700' :
                                                        'bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                <option value="New">New</option>
                                                <option value="Contacted">Contacted</option>
                                                <option value="Closed">Closed</option>
                                            </select>
                                        </td>
                                        <td className="py-4 px-4 text-sm text-gray-light">
                                            {new Date(enquiry.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="py-4 px-4 flex gap-2">
                                            <button
                                                onClick={() => openDetail(enquiry)}
                                                className="text-herbal hover:text-herbal-dark font-medium text-sm"
                                            >
                                                View
                                            </button>
                                            <button
                                                onClick={() => openDeleteModal(enquiry)}
                                                className="text-red-500 hover:text-red-700 font-medium text-sm"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredEnquiries.length === 0 && (
                        <div className="text-center py-12 text-gray-light">
                            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                            </svg>
                            <p>No enquiries found</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Detail Modal */}
            {selectedEnquiry && (
                <div className="fixed inset-0 bg-charcoal/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-display text-xl font-semibold text-charcoal">
                                Enquiry Details
                            </h3>
                            <button
                                onClick={() => setSelectedEnquiry(null)}
                                className="text-gray-light hover:text-charcoal"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="space-y-4">
                            {/* Customer Info */}
                            <div className="bg-honey rounded-xl p-4">
                                <h4 className="font-medium text-charcoal mb-3">Customer Information</h4>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-gray-light block">Name</span>
                                        <span className="text-charcoal font-medium">{selectedEnquiry.name}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-light block">Phone</span>
                                        <a href={`tel:${selectedEnquiry.phone}`} className="text-herbal font-medium">
                                            {selectedEnquiry.phone}
                                        </a>
                                    </div>
                                    <div>
                                        <span className="text-gray-light block">Email</span>
                                        <span className="text-charcoal font-medium">{selectedEnquiry.email || '-'}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-light block">Service</span>
                                        <span className="text-charcoal font-medium">{selectedEnquiry.service}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Message */}
                            <div className="bg-honey rounded-xl p-4">
                                <h4 className="font-medium text-charcoal mb-2">Message</h4>
                                <p className="text-gray-light text-sm">{selectedEnquiry.message}</p>
                            </div>

                            {/* Status */}
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Status</label>
                                <select
                                    value={selectedEnquiry.status}
                                    onChange={(e) => handleStatusChange(selectedEnquiry.id, e.target.value as Enquiry['status'])}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                >
                                    <option value="New">New</option>
                                    <option value="Contacted">Contacted</option>
                                    <option value="Closed">Closed</option>
                                </select>
                            </div>

                            {/* Internal Notes */}
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Internal Notes</label>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    rows={3}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none resize-none"
                                    placeholder="Add notes about this enquiry..."
                                />
                            </div>

                            {/* Date */}
                            <div className="text-sm text-gray-light">
                                Received: {new Date(selectedEnquiry.createdAt).toLocaleString()}
                            </div>
                        </div>

                        <div className="flex space-x-3 mt-6">
                            <button
                                onClick={() => setSelectedEnquiry(null)}
                                className="flex-1 px-4 py-3 border border-honey-dark rounded-xl font-medium hover:bg-honey transition-colors"
                            >
                                Close
                            </button>
                            <button
                                onClick={handleSaveNotes}
                                className="flex-1 px-4 py-3 bg-herbal text-white rounded-xl font-medium hover:bg-herbal-dark transition-colors"
                            >
                                Save Notes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteModalOpen && deleteTarget && (
                <div className="fixed inset-0 bg-charcoal/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-display text-xl font-semibold text-charcoal">
                                Confirm Delete
                            </h3>
                            <button
                                onClick={() => setDeleteModalOpen(false)}
                                className="text-gray-light hover:text-charcoal"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="mb-4">
                            <p className="text-gray-light mb-2">
                                Are you sure you want to delete the enquiry from <strong className="text-charcoal">{deleteTarget.name}</strong>?
                            </p>
                            <p className="text-sm text-red-500">This action cannot be undone.</p>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-charcoal mb-2">
                                Enter Admin Password to Confirm
                            </label>
                            <input
                                type="password"
                                value={deletePassword}
                                onChange={(e) => setDeletePassword(e.target.value)}
                                placeholder="Enter password"
                                className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all outline-none"
                            />
                            {deleteError && (
                                <p className="text-red-500 text-sm mt-2">{deleteError}</p>
                            )}
                        </div>

                        <div className="flex space-x-3">
                            <button
                                onClick={() => setDeleteModalOpen(false)}
                                className="flex-1 px-4 py-3 border border-honey-dark rounded-xl font-medium hover:bg-honey transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={!deletePassword || deleting}
                                className="flex-1 px-4 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {deleting ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default EnquiryManagement;
