import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';
import { useEnquiry } from '../../context/EnquiryContext';
import { useGallery } from '../../context/GalleryContext';

// SVG Icon Components
const EnvelopeIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const SparkleIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

const ImageIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const RefreshIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
);

const PlusIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
);

const InboxIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
    </svg>
);

const CogIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const GlobeIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
);

const EmptyMailboxIcon = ({ className = "w-12 h-12" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
    </svg>
);

const Dashboard: React.FC = () => {
    const { enquiries, loading: enquiriesLoading, refreshEnquiries } = useEnquiry();
    const { gallery, loading: galleryLoading, refreshGallery } = useGallery();
    const [refreshing, setRefreshing] = useState(false);

    const newEnquiries = enquiries.filter(e => e.status === 'New').length;
    const totalEnquiries = enquiries.length;
    const totalGalleryImages = gallery.length;

    const handleRefresh = async () => {
        setRefreshing(true);
        await Promise.all([refreshEnquiries(), refreshGallery()]);
        setRefreshing(false);
    };

    const stats = [
        {
            label: 'Total Enquiries',
            value: totalEnquiries,
            icon: <EnvelopeIcon />,
            color: 'bg-blue-100 text-blue-600'
        },
        {
            label: 'New Enquiries',
            value: newEnquiries,
            icon: <SparkleIcon />,
            color: 'bg-green-100 text-green-600'
        },
        {
            label: 'Gallery Images',
            value: totalGalleryImages,
            icon: <ImageIcon />,
            color: 'bg-purple-100 text-purple-600'
        }
    ];

    const isLoading = enquiriesLoading || galleryLoading;

    return (
        <AdminLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="font-display text-2xl lg:text-3xl font-bold text-charcoal">
                            Dashboard
                        </h1>
                        <p className="text-gray-light mt-1">Welcome back to Honey Herbal admin panel</p>
                    </div>
                    <button
                        onClick={handleRefresh}
                        disabled={refreshing || isLoading}
                        className="flex items-center px-4 py-2 bg-white border border-secondary text-charcoal rounded-xl font-medium hover:bg-secondary-light/20 transition-colors disabled:opacity-50"
                    >
                        <span className={`mr-2 ${refreshing ? 'animate-spin' : ''}`}>
                            <RefreshIcon />
                        </span>
                        {refreshing ? 'Refreshing...' : 'Refresh Data'}
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-light text-sm">{stat.label}</p>
                                    <p className="text-3xl font-bold text-charcoal mt-1">
                                        {isLoading ? '...' : stat.value}
                                    </p>
                                </div>
                                <div className={`w-14 h-14 rounded-xl ${stat.color} flex items-center justify-center`}>
                                    {stat.icon}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <h2 className="font-display text-xl font-semibold text-charcoal mb-4">
                        Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <Link
                            to="/admin/gallery"
                            className="flex items-center p-4 bg-primary/10 rounded-xl hover:bg-primary/20 transition-colors group"
                        >
                            <span className="mr-3 text-primary">
                                <PlusIcon />
                            </span>
                            <span className="font-medium text-charcoal group-hover:text-primary transition-colors">
                                Add Photo
                            </span>
                        </Link>
                        <Link
                            to="/admin/enquiries"
                            className="flex items-center p-4 bg-secondary/20 rounded-xl hover:bg-secondary/30 transition-colors group"
                        >
                            <span className="mr-3 text-secondary-dark">
                                <InboxIcon />
                            </span>
                            <span className="font-medium text-charcoal group-hover:text-secondary-dark transition-colors">
                                View Enquiries
                            </span>
                        </Link>
                        <Link
                            to="/admin/settings"
                            className="flex items-center p-4 bg-blue-100 rounded-xl hover:bg-blue-200 transition-colors group"
                        >
                            <span className="mr-3 text-blue-600">
                                <CogIcon />
                            </span>
                            <span className="font-medium text-charcoal group-hover:text-blue-600 transition-colors">
                                Update Settings
                            </span>
                        </Link>
                        <a
                            href="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center p-4 bg-purple-100 rounded-xl hover:bg-purple-200 transition-colors group"
                        >
                            <span className="mr-3 text-purple-600">
                                <GlobeIcon />
                            </span>
                            <span className="font-medium text-charcoal group-hover:text-purple-600 transition-colors">
                                View Website
                            </span>
                        </a>
                    </div>
                </div>

                {/* Recent Enquiries */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-display text-xl font-semibold text-charcoal">
                            Recent Enquiries
                        </h2>
                        <Link to="/admin/enquiries" className="text-primary hover:underline text-sm font-medium">
                            View All →
                        </Link>
                    </div>

                    {isLoading ? (
                        <div className="text-center py-8 text-gray-light">Loading...</div>
                    ) : enquiries.length === 0 ? (
                        <div className="text-center py-8 text-gray-light">
                            <EmptyMailboxIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                            <p>No enquiries yet</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-secondary-light">
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-light">Name</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-light">Service</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-light">Status</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-light">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {enquiries.slice(0, 5).map((enquiry) => (
                                        <tr key={enquiry.id} className="border-b border-secondary-light/50 last:border-0 hover:bg-secondary-light/20">
                                            <td className="py-3 px-4 text-sm text-charcoal font-medium">{enquiry.name}</td>
                                            <td className="py-3 px-4 text-sm text-gray-light">{enquiry.service}</td>
                                            <td className="py-3 px-4">
                                                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${enquiry.status === 'New' ? 'bg-green-100 text-green-700' :
                                                    enquiry.status === 'Contacted' ? 'bg-yellow-100 text-yellow-700' :
                                                        'bg-gray-100 text-gray-700'
                                                    }`}>
                                                    {enquiry.status}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-light">
                                                {new Date(enquiry.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;
