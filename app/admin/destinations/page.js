'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      console.log('Fetching destinations...');
      const response = await fetch('/api/admin/destinations');
      const data = await response.json();
      console.log('Fetched destinations:', data);
      setDestinations(data);
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error fetching destinations');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, destinationName) => {
    console.log('Delete function called with ID:', id);
    console.log('Destination name:', destinationName);
    
    // Validation
    if (!id) {
      console.error('No ID provided to delete function');
      toast.error('Cannot delete: No ID provided');
      return;
    }

    // Show confirmation with name
    if (!confirm(`Are you sure you want to delete "${destinationName}"? This action cannot be undone.`)) {
      return;
    }

    // Show loading toast
    const loadingToast = toast.loading('Deleting destination...');

    try {
      console.log('Sending DELETE request to:', `/api/admin/destinations/${id}`);
      
      const response = await fetch(`/api/admin/destinations/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('Response status:', response.status);
      
      const data = await response.json();
      console.log('Response data:', data);

      toast.dismiss(loadingToast);

      if (data.success) {
        toast.success(`"${destinationName}" deleted successfully`);
        fetchDestinations(); // Refresh the list
      } else {
        toast.error(data.message || 'Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.dismiss(loadingToast);
      toast.error('Error deleting destination');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Destinations ({destinations.length})</h1>
        <Link 
          href="/admin/destinations/new" 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <PlusIcon className="h-5 w-5" />
          Add New Destination
        </Link>
      </div>

      {destinations.length === 0 ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
          <p className="text-yellow-800 mb-4">No destinations found. Create your first destination!</p>
          <Link 
            href="/admin/destinations/new" 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Create Destination
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {destinations.map((dest) => (
                <tr key={dest._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {dest.featuredImage ? (
                      <img 
                        src={dest.featuredImage} 
                        alt={dest.destinationName}
                        className="h-10 w-10 rounded-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/40';
                        }}
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-xs text-gray-500">No img</span>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{dest.destinationName}</div>
                    <div className="text-sm text-gray-500">{dest.slug}</div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs bg-gray-100 p-1 rounded">{dest._id}</code>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {dest.city && <span>{dest.city}, </span>}
                      {dest.state && <span>{dest.state}, </span>}
                      {dest.country}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      dest.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {dest.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <div className="flex items-center gap-3">
                      <Link 
                        href={`/admin/destinations/${dest._id}`}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <PencilIcon className="h-5 w-5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(dest._id, dest.destinationName)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}