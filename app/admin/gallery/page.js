'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { 
  PencilIcon, 
  TrashIcon, 
  PlusIcon,
  PhotoIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

export default function GalleryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const response = await fetch('/api/admin/gallery');
      const data = await response.json();
      setImages(data);
    } catch (error) {
      toast.error('Error fetching gallery images');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Are you sure you want to delete this image?`)) return;

    try {
      const response = await fetch(`/api/admin/gallery/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Image deleted successfully');
        fetchImages();
      } else {
        toast.error(data.message || 'Delete failed');
      }
    } catch (error) {
      toast.error('Error deleting image');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`/api/admin/gallery/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      const data = await response.json();

      if (data.success) {
        toast.success(`Status updated to ${newStatus}`);
        fetchImages();
      } else {
        toast.error(data.message || 'Update failed');
      }
    } catch (error) {
      toast.error('Error updating status');
    }
  };

  const getStatusBadge = (status) => {
    return status === 'Active' 
      ? 'bg-green-100 text-green-800 border-green-200'
      : 'bg-red-100 text-red-800 border-red-200';
  };

  const getCategoryBadge = (category) => {
    const colors = {
      'Tour': 'bg-purple-100 text-purple-800',
      'Destination': 'bg-blue-100 text-blue-800',
      'Office': 'bg-orange-100 text-orange-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const filteredImages = images.filter(image => {
    const categoryMatch = categoryFilter === 'All' ? true : image.category === categoryFilter;
    const statusMatch = statusFilter === 'All' ? true : image.status === statusFilter;
    return categoryMatch && statusMatch;
  });

  const categories = ['All', 'Tour', 'Destination', 'Office'];
  const stats = {
    total: images.length,
    tour: images.filter(i => i.category === 'Tour').length,
    destination: images.filter(i => i.category === 'Destination').length,
    office: images.filter(i => i.category === 'Office').length,
    active: images.filter(i => i.status === 'Active').length
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gallery</h1>
          <p className="text-gray-600 mt-1">Manage images for tours, destinations, and office</p>
        </div>
        
        {/* Create Button */}
        <Link
          href="/admin/gallery/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <PlusIcon className="h-5 w-5" />
          Add New Image
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500">
          <p className="text-sm text-gray-600">Total Images</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-purple-500">
          <p className="text-sm text-gray-600">Tour Images</p>
          <p className="text-2xl font-bold text-purple-600">{stats.tour}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500">
          <p className="text-sm text-gray-600">Destination Images</p>
          <p className="text-2xl font-bold text-blue-600">{stats.destination}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-orange-500">
          <p className="text-sm text-gray-600">Office Images</p>
          <p className="text-2xl font-bold text-orange-600">{stats.office}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
          <p className="text-sm text-gray-600">Active</p>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category Filter
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status Filter
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredImages.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
          <PhotoIcon className="h-16 w-16 mx-auto text-gray-400 mb-4" />
          <p className="text-lg">No images found</p>
          <p className="text-sm mt-2">Add your first image to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((item) => (
            <div 
              key={item._id} 
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
            >
              {/* Image */}
              <div className="relative aspect-square bg-gray-100">
                <img 
                  src={item.image} 
                  alt={item.title || 'Gallery image'}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => {
                      setSelectedImage(item);
                      setShowPreviewModal(true);
                    }}
                    className="bg-white text-gray-900 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                    title="Preview"
                  >
                    <EyeIcon className="h-5 w-5" />
                  </button>
                  <Link
                    href={`/admin/gallery/${item._id}`}
                    className="bg-white text-gray-900 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                    title="Edit"
                  >
                    <PencilIcon className="h-5 w-5" />
                  </Link>
                  <button
                    onClick={() => handleDelete(item._id, item.title)}
                    className="bg-white text-gray-900 p-2 rounded-full hover:bg-red-600 hover:text-white transition-colors"
                    title="Delete"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>

                {/* Status Badge */}
                <div className="absolute top-2 right-2">
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item._id, e.target.value)}
                    className={`text-xs font-medium rounded-full px-2 py-1 border ${getStatusBadge(item.status)}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Details */}
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getCategoryBadge(item.category)}`}>
                    {item.category}
                  </span>
                </div>
                {item.title && (
                  <p className="text-sm text-gray-700 truncate">{item.title}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Added: {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {showPreviewModal && selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedImage.title || 'Gallery Image'}
                </h2>
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                {/* Large Image */}
                <div className="bg-gray-100 rounded-lg overflow-hidden">
                  <img 
                    src={selectedImage.image} 
                    alt={selectedImage.title || 'Gallery image'}
                    className="w-full h-auto max-h-[60vh] object-contain"
                  />
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Category</p>
                    <p className={`text-sm font-medium px-2 py-1 rounded-full inline-block ${getCategoryBadge(selectedImage.category)}`}>
                      {selectedImage.category}
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Status</p>
                    <p className={`text-sm font-medium px-2 py-1 rounded-full inline-block ${getStatusBadge(selectedImage.status)}`}>
                      {selectedImage.status}
                    </p>
                  </div>
                </div>

                {selectedImage.title && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Title</p>
                    <p className="text-gray-900">{selectedImage.title}</p>
                  </div>
                )}

                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Image URL</p>
                  <p className="text-sm text-gray-600 break-all">{selectedImage.image}</p>
                </div>

                <div className="text-sm text-gray-500">
                  Added: {new Date(selectedImage.createdAt).toLocaleString()}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                <Link
                  href={`/admin/gallery/${selectedImage._id}`}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  onClick={() => setShowPreviewModal(false)}
                >
                  Edit Image
                </Link>
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}