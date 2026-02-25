import React, { useState, useRef } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useGallery } from '../../context/GalleryContext';
import { GalleryItem } from '../../types';

const GalleryManagement: React.FC = () => {
    const { gallery, loading, addItem, updateItem, deleteItem, uploadImage } = useGallery();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string>('');
    const [formData, setFormData] = useState({
        caption: '',
        category: 'Other' as GalleryItem['category'],
        imageUrl: ''
    });
    const fileInputRef = useRef<HTMLInputElement>(null);

    const categories: GalleryItem['category'][] = ['Hair', 'Facial', 'Bridal', 'Other'];

    const handleOpenModal = (item?: GalleryItem) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                caption: item.caption,
                category: item.category,
                imageUrl: item.imageUrl
            });
            setPreviewUrl(item.imageUrl);
        } else {
            setEditingItem(null);
            setFormData({ caption: '', category: 'Other', imageUrl: '' });
            setPreviewUrl('');
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        setFormData({ caption: '', category: 'Other', imageUrl: '' });
        setPreviewUrl('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Show preview immediately
        const reader = new FileReader();
        reader.onload = () => {
            setPreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Upload file
        try {
            setUploading(true);
            const imageUrl = await uploadImage(file);
            setFormData(prev => ({ ...prev, imageUrl }));
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Failed to upload image. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async () => {
        if (!formData.caption) return;

        try {
            if (editingItem) {
                await updateItem(editingItem.id, formData);
            } else {
                await addItem({
                    imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
                    caption: formData.caption,
                    category: formData.category
                });
            }
            handleCloseModal();
        } catch (error) {
            console.error('Save failed:', error);
            alert('Failed to save. Please try again.');
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteItem(id);
            setDeleteConfirm(null);
        } catch (error) {
            console.error('Delete failed:', error);
            alert('Failed to delete. Please try again.');
        }
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center h-64">
                    <div className="text-herbal text-lg">Loading gallery...</div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="font-display text-2xl lg:text-3xl font-bold text-charcoal">
                            Gallery Management
                        </h1>
                        <p className="text-gray-light mt-1">Manage your salon's photo gallery</p>
                    </div>
                    <button
                        onClick={() => handleOpenModal()}
                        className="flex items-center px-4 py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors shadow-md"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Photo
                    </button>
                </div>

                {/* Gallery Grid */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {gallery.map((item) => (
                            <div key={item.id} className="group relative rounded-xl overflow-hidden bg-honey">
                                <img
                                    src={item.imageUrl}
                                    alt={item.caption}
                                    className="w-full aspect-square object-cover"
                                />
                                <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                                    <button
                                        onClick={() => handleOpenModal(item)}
                                        className="p-2 bg-white rounded-lg hover:bg-secondary-light transition-colors"
                                        title="Edit"
                                    >
                                        <svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => setDeleteConfirm(item.id)}
                                        className="p-2 bg-white rounded-lg hover:bg-red-100 transition-colors"
                                        title="Delete"
                                    >
                                        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 to-transparent p-3">
                                    <span className="inline-block px-2 py-1 bg-herbal text-white text-xs rounded-full mb-1">
                                        {item.category}
                                    </span>
                                    <p className="text-white text-sm truncate">{item.caption}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {gallery.length === 0 && (
                        <div className="text-center py-12 text-gray-light">
                            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p>No photos yet. Add your first photo!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Add/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-charcoal/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
                        <h3 className="font-display text-xl font-semibold text-charcoal mb-4">
                            {editingItem ? 'Edit Photo' : 'Add New Photo'}
                        </h3>

                        <div className="space-y-4">
                            {/* Image Upload */}
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">
                                    Upload Image
                                </label>
                                <div
                                    className="border-2 border-dashed border-honey-dark rounded-xl p-4 text-center cursor-pointer hover:border-herbal transition-colors"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    {previewUrl ? (
                                        <div className="relative">
                                            <img
                                                src={previewUrl}
                                                alt="Preview"
                                                className="w-full h-40 object-cover rounded-lg"
                                            />
                                            {uploading && (
                                                <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg">
                                                    <span className="text-herbal">Uploading...</span>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="py-8">
                                            <svg className="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <p className="text-gray-light text-sm">Click to select an image</p>
                                            <p className="text-gray-light text-xs mt-1">JPG, PNG, GIF, WebP (max 10MB)</p>
                                        </div>
                                    )}
                                </div>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/gif,image/webp"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                            </div>

                            {/* Caption */}
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">
                                    Caption *
                                </label>
                                <input
                                    type="text"
                                    value={formData.caption}
                                    onChange={(e) => setFormData(prev => ({ ...prev, caption: e.target.value }))}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                    placeholder="Photo description"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">
                                    Category *
                                </label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as GalleryItem['category'] }))}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex space-x-3 mt-6">
                            <button
                                onClick={handleCloseModal}
                                className="flex-1 px-4 py-3 border border-honey-dark rounded-xl font-medium hover:bg-honey transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={!formData.caption || uploading}
                                className="flex-1 px-4 py-3 bg-herbal text-white rounded-xl font-medium hover:bg-herbal-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {uploading ? 'Uploading...' : editingItem ? 'Update' : 'Add Photo'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            {deleteConfirm && (
                <div className="fixed inset-0 bg-charcoal/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center">
                        <svg className="w-16 h-16 mx-auto mb-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <h3 className="font-display text-xl font-semibold text-charcoal mb-2">
                            Delete Photo?
                        </h3>
                        <p className="text-gray-light mb-6">
                            This action cannot be undone.
                        </p>
                        <div className="flex space-x-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="flex-1 px-4 py-3 border border-honey-dark rounded-xl font-medium hover:bg-honey transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleDelete(deleteConfirm)}
                                className="flex-1 px-4 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default GalleryManagement;
