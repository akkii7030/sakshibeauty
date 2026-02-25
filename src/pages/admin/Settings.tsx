import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useSettings } from '../../context/SettingsContext';
import { Settings as SettingsType } from '../../types';

const Settings: React.FC = () => {
    const { settings, updateSettings } = useSettings();
    const [formData, setFormData] = useState<SettingsType>(settings);
    const [saved, setSaved] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        if (name.startsWith('social.')) {
            const socialKey = name.split('.')[1] as 'facebook' | 'instagram';
            setFormData(prev => ({
                ...prev,
                socialLinks: {
                    ...prev.socialLinks,
                    [socialKey]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleSave = () => {
        updateSettings(formData);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <AdminLayout>
            <div className="space-y-6 max-w-2xl">
                {/* Header */}
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold text-charcoal">
                        Settings
                    </h1>
                    <p className="text-gray-light mt-1">Manage your website settings and content</p>
                </div>

                {/* Settings Form */}
                <div className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
                    {/* Contact Information */}
                    <div>
                        <h2 className="font-display text-lg font-semibold text-charcoal mb-4 flex items-center">
                            <span className="mr-2">📞</span> Contact Information
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Phone Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">WhatsApp Number</label>
                                <input
                                    type="text"
                                    name="whatsapp"
                                    value={formData.whatsapp}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Working Hours</label>
                                <input
                                    type="text"
                                    name="workingHours"
                                    value={formData.workingHours}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <hr className="border-honey-dark" />

                    {/* Website Content */}
                    <div>
                        <h2 className="font-display text-lg font-semibold text-charcoal mb-4 flex items-center">
                            <span className="mr-2">🌐</span> Website Content
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Hero Tagline</label>
                                <input
                                    type="text"
                                    name="heroTagline"
                                    value={formData.heroTagline}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">About Section Text</label>
                                <textarea
                                    name="aboutText"
                                    value={formData.aboutText}
                                    onChange={handleChange}
                                    rows={6}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none resize-none"
                                />
                                <p className="text-xs text-gray-light mt-1">Separate paragraphs with blank lines</p>
                            </div>
                        </div>
                    </div>

                    <hr className="border-honey-dark" />

                    {/* Social Links */}
                    <div>
                        <h2 className="font-display text-lg font-semibold text-charcoal mb-4 flex items-center">
                            <span className="mr-2">🔗</span> Social Media Links
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Facebook URL</label>
                                <input
                                    type="url"
                                    name="social.facebook"
                                    value={formData.socialLinks.facebook || ''}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                    placeholder="https://facebook.com/yourpage"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-2">Instagram URL</label>
                                <input
                                    type="url"
                                    name="social.instagram"
                                    value={formData.socialLinks.instagram || ''}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-honey-dark bg-honey focus:ring-2 focus:ring-herbal focus:border-transparent transition-all outline-none"
                                    placeholder="https://instagram.com/yourprofile"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Save Button */}
                    <div className="pt-4">
                        <button
                            onClick={handleSave}
                            className="w-full px-6 py-4 bg-herbal text-white rounded-xl font-medium hover:bg-herbal-dark transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
                        >
                            {saved ? (
                                <>✓ Settings Saved!</>
                            ) : (
                                <>Save Settings</>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Settings;
