'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { toast } from 'react-hot-toast';
import ImageUploader from '@/components/admin/ImageUploader';
import TipTapEditor from '@/components/admin/TipTapEditor';
import { ArrowLeftIcon, PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function EditTour() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [destinations, setDestinations] = useState([]);
  const [formData, setFormData] = useState({
    tourName: '',
    slug: '',
    destination: '',
    duration: '',
    price: '',
    featuredImage: '',
    galleryImages: [],
    tourDescription: '',
    itinerary: '',
    highlights: [],
    inclusions: [],
    exclusions: [],
    status: 'Active',
    seoTitle: '',
    seoDescription: ''
  });

  // New item states
  const [newHighlight, setNewHighlight] = useState('');
  const [newInclusion, setNewInclusion] = useState('');
  const [newExclusion, setNewExclusion] = useState('');

  useEffect(() => {
    if (id) {
      fetchTour();
      fetchDestinations();
    }
  }, [id]);

 const fetchTour = async () => {
  try {
    console.log('Fetching tour with ID:', id);
    
    const response = await fetch(`/api/admin/tours/${id}`);
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Received data:', data);
    
    // Agar data success flag ke saath aaye
    if (data.success === false) {
      toast.error(data.message || 'Tour not found');
      router.push('/admin/tours');
      return;
    }
    
    setFormData(data);
    
  } catch (error) {
    console.error('Fetch error:', error);
    toast.error('Error fetching tour');
  } finally {
    setFetchLoading(false);
  }
};

  const fetchDestinations = async () => {
    try {
      const response = await fetch('/api/admin/destinations');
      const data = await response.json();
      setDestinations(data);
    } catch (error) {
      toast.error('Error fetching destinations');
    }
  };

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const handleNameChange = (e) => {
    const name = e.target.value;
    setFormData({
      ...formData,
      tourName: name,
      slug: generateSlug(name)
    });
  };

  const handleGalleryUpload = (url) => {
    setFormData({
      ...formData,
      galleryImages: [...formData.galleryImages, url]
    });
  };

  const removeGalleryImage = (index) => {
    const newGallery = [...formData.galleryImages];
    newGallery.splice(index, 1);
    setFormData({ ...formData, galleryImages: newGallery });
  };

  // Add items to lists
  const addHighlight = () => {
    if (newHighlight.trim()) {
      setFormData({
        ...formData,
        highlights: [...formData.highlights, newHighlight.trim()]
      });
      setNewHighlight('');
    }
  };

  const addInclusion = () => {
    if (newInclusion.trim()) {
      setFormData({
        ...formData,
        inclusions: [...formData.inclusions, newInclusion.trim()]
      });
      setNewInclusion('');
    }
  };

  const addExclusion = () => {
    if (newExclusion.trim()) {
      setFormData({
        ...formData,
        exclusions: [...formData.exclusions, newExclusion.trim()]
      });
      setNewExclusion('');
    }
  };

  const removeItem = (type, index) => {
    const newArray = [...formData[type]];
    newArray.splice(index, 1);
    setFormData({ ...formData, [type]: newArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`/api/admin/tours/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Tour updated successfully');
        router.push('/admin/tours');
      } else {
        toast.error(data.message || 'Update failed');
      }
    } catch (error) {
      toast.error('Error updating tour');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link 
          href="/admin/tours"
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Tour</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left Column */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tour Name *
              </label>
              <input
                type="text"
                value={formData.tourName}
                onChange={handleNameChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Royal Rajasthan Tour"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Slug *
              </label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({...formData, slug: e.target.value})}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                placeholder="royal-rajasthan-tour"
              />
              <p className="text-xs text-gray-500 mt-1">URL-friendly name (auto-generated)</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination *
              </label>
              <select
                value={formData.destination}
                onChange={(e) => setFormData({...formData, destination: e.target.value})}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Destination</option>
                {destinations.map((dest) => (
                  <option key={dest._id} value={dest._id}>
                    {dest.destinationName} {dest.city && `- ${dest.city}`} {dest.state && `, ${dest.state}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration *
                </label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="5 Days / 4 Nights"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="25000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <ImageUploader
              label="Featured Image *"
              onUpload={(url) => setFormData({...formData, featuredImage: url})}
              existingImage={formData.featuredImage}
            />
          </div>
        </div>

        {/* Tour Description */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tour Description *
          </label>
          <TipTapEditor
            value={formData.tourDescription}
            onChange={(value) => setFormData({...formData, tourDescription: value})}
            placeholder="Enter tour description..."
          />
        </div>

        {/* Itinerary */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Itinerary (Day-wise) *
          </label>
          <TipTapEditor
            value={formData.itinerary}
            onChange={(value) => setFormData({...formData, itinerary: value})}
            placeholder="Enter day-wise itinerary..."
          />
        </div>

        {/* Gallery Images */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gallery Images
          </label>
          
          <div className="grid grid-cols-4 gap-4 mb-4">
            {formData.galleryImages?.map((img, index) => (
              <div key={index} className="relative group">
                <img 
                  src={img} 
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-24 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeGalleryImage(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
            
            <div className="w-full h-24">
              <ImageUploader
                onUpload={handleGalleryUpload}
                existingImage=""
              />
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Highlights
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newHighlight}
              onChange={(e) => setNewHighlight(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter a highlight"
            />
            <button
              type="button"
              onClick={addHighlight}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-1"
            >
              <PlusIcon className="h-5 w-5" />
              Add
            </button>
          </div>
          <div className="space-y-2">
            {formData.highlights?.map((item, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                <span className="text-sm text-gray-700">{item}</span>
                <button
                  type="button"
                  onClick={() => removeItem('highlights', index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Inclusions */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Inclusions
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newInclusion}
              onChange={(e) => setNewInclusion(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter an inclusion"
            />
            <button
              type="button"
              onClick={addInclusion}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-1"
            >
              <PlusIcon className="h-5 w-5" />
              Add
            </button>
          </div>
          <div className="space-y-2">
            {formData.inclusions?.map((item, index) => (
              <div key={index} className="flex items-center justify-between bg-green-50 p-2 rounded">
                <span className="text-sm text-gray-700">✓ {item}</span>
                <button
                  type="button"
                  onClick={() => removeItem('inclusions', index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Exclusions */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Exclusions
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newExclusion}
              onChange={(e) => setNewExclusion(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter an exclusion"
            />
            <button
              type="button"
              onClick={addExclusion}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-1"
            >
              <PlusIcon className="h-5 w-5" />
              Add
            </button>
          </div>
          <div className="space-y-2">
            {formData.exclusions?.map((item, index) => (
              <div key={index} className="flex items-center justify-between bg-red-50 p-2 rounded">
                <span className="text-sm text-gray-700">✗ {item}</span>
                <button
                  type="button"
                  onClick={() => removeItem('exclusions', index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SEO Section */}
        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">SEO Settings</h2>
          
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO Title
              </label>
              <input
                type="text"
                value={formData.seoTitle || ''}
                onChange={(e) => setFormData({...formData, seoTitle: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Title for search engines"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SEO Description
              </label>
              <textarea
                value={formData.seoDescription || ''}
                onChange={(e) => setFormData({...formData, seoDescription: e.target.value})}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Description for search engines"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6 flex justify-end gap-4">
          <Link
            href="/admin/tours"
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Updating...' : 'Update Tour'}
          </button>
        </div>
      </form>
    </div>
  );
}