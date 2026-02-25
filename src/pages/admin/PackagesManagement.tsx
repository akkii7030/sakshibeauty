import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { usePackages } from '../../context/PackagesContext';
import { Offer } from '../../types';

const PackagesManagement: React.FC = () => {
    const { packages, addPackage, updatePackage, deletePackage } = usePackages();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPackage, setEditingPackage] = useState<Offer | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        discount: '',
        validUntil: ''
    });
    const [saving, setSaving] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    const handleOpenModal = (pkg?: Offer) => {
        if (pkg) {
            setEditingPackage(pkg);
            setFormData({
                title: pkg.title,
                description: pkg.description,
                discount: pkg.discount || '',
                validUntil: pkg.validUntil || ''
            });
        } else {
            setEditingPackage(null);
            setFormData({
                title: '',
                description: '',
                discount: '',
                validUntil: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingPackage(null);
        setFormData({
            title: '',
            description: '',
            discount: '',
            validUntil: ''
        });
    };

    const handleSave = async () => {
        if (!formData.title || !formData.description) {
            alert('Please fill in title and description');
            return;
        }

        setSaving(true);
        try {
            const data = {
                title: formData.title,
                description: formData.description,
                discount: formData.discount || undefined,
                validUntil: formData.validUntil || undefined
            };

            if (editingPackage) {
                await updatePackage(editingPackage.id, data);
            } else {
                await addPackage(data);
            }
            handleCloseModal();
        } catch (error) {
            console.error('Failed to save package:', error);
            alert('Failed to save package. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await deletePackage(id);
            setDeleteConfirm(null);
        } catch (error) {
            console.error('Failed to delete package:', error);
            alert('Failed to delete package. Please try again.');
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'No expiry';
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
                            Packages Management
                        </h1>
                        <p className="text-gray-light mt-1">
                            Manage special offers and packages displayed on your website
                        </p>
                    </div>
                    <button
                        onClick={() => handleOpenModal()}
                        className="inline-flex items-center px-4 py-2 bg-herbal text-white rounded-xl font-medium hover:bg-herbal-dark transition-colors shadow-md"
                    >
                        <span className="text-lg mr-2">+</span>
                        Add Package
                    </button>
                </div>

                {/* Packages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.id}
                            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow border border-honey-dark relative overflow-hidden"
                        >
                            {/* Discount Badge */}
                            {pkg.discount && (
                                <div className="absolute -right-8 top-6 bg-rose text-white text-xs font-bold py-1 px-10 rotate-45 shadow-md">
                                    {pkg.discount}
                                </div>
                            )}

                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                    </svg>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleOpenModal(pkg)}
                                        className="p-2 text-gray-light hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                                        title="Edit"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => setDeleteConfirm(pkg.id)}
                                        className="p-2 text-gray-light hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Delete"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <h3 className="font-display text-lg font-semibold text-charcoal mb-2">
                                {pkg.title}
                            </h3>
                            <p className="text-gray-light text-sm mb-4 line-clamp-3">
                                {pkg.description}
                            </p>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-rose-dark">
                                    Valid until: {formatDate(pkg.validUntil)}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Add/Edit Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                            <div className="p-6 border-b border-gray-200">
                                <h2 className="font-display text-xl font-semibold text-charcoal">
                                    {editingPackage ? 'Edit Package' : 'Add New Package'}
                                </h2>
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-1">
                                        Title *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-herbal focus:border-transparent"
                                        placeholder="e.g., Summer Glow Package"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-1">
                                        Description *
                                    </label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        rows={3}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-herbal focus:border-transparent resize-none"
                                        placeholder="Describe what's included in the package..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-1">
                                        Discount / Offer
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.discount}
                                        onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-herbal focus:border-transparent"
                                        placeholder="e.g., 20% Off, ₹500 Off, Save 15%"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-1">
                                        Valid Until
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.validUntil}
                                        onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-herbal focus:border-transparent"
                                    />
                                </div>
                            </div>
                            <div className="p-6 border-t border-gray-200 flex gap-3 justify-end">
                                <button
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 text-gray-light hover:text-charcoal transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSave}
                                    disabled={saving}
                                    className="px-6 py-2 bg-herbal text-white rounded-xl font-medium hover:bg-herbal-dark transition-colors disabled:opacity-50"
                                >
                                    {saving ? 'Saving...' : editingPackage ? 'Update' : 'Add Package'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Delete Confirmation Modal */}
                {deleteConfirm && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
                            <h3 className="font-display text-lg font-semibold text-charcoal mb-2">
                                Delete Package?
                            </h3>
                            <p className="text-gray-light text-sm mb-6">
                                Are you sure you want to delete this package? This action cannot be undone.
                            </p>
                            <div className="flex gap-3 justify-end">
                                <button
                                    onClick={() => setDeleteConfirm(null)}
                                    className="px-4 py-2 text-gray-light hover:text-charcoal transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleDelete(deleteConfirm)}
                                    className="px-4 py-2 bg-rose text-white rounded-xl font-medium hover:bg-rose-dark transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default PackagesManagement;
