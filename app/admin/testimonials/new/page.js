'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import ImageUploader from '@/components/admin/ImageUploader';
import { ArrowLeftIcon, StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import Link from 'next/link';

export default function NewTestimonial() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({
    clientName: '',
    photo: '',
    review: '',
    rating: 5,
    status: 'Active'
  });

  const handlePhotoUpload = (url) => {
    setFormData({
      ...formData,
      photo: url
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.clientName || !formData.review) {
      toast.error('Please fill all required fields');
      return;
    }
    
    setLoading(true);

    try {
      const response = await fetch('/api/admin/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Testimonial created successfully');
        router.push('/admin/testimonials');
      } else {
        toast.error(data.message || 'Creation failed');
      }
    } catch (error) {
      toast.error('Error creating testimonial');
    } finally {
      setLoading(false);
    }
  };

  const renderRatingStars = () => {
    return [...Array(5)].map((_, index) => {
      const ratingValue = index + 1;
      return (
        <button
          key={index}
          type="button"
          onClick={() => setFormData({...formData, rating: ratingValue})}
          onMouseEnter={() => setHoverRating(ratingValue)}
          onMouseLeave={() => setHoverRating(0)}
          className="focus:outline-none"
        >
          {ratingValue <= (hoverRating || formData.rating) ? (
            <StarIconSolid className="h-8 w-8 text-yellow-400 hover:scale-110 transition-transform" />
          ) : (
            <StarIcon className="h-8 w-8 text-gray-300 hover:text-yellow-200 transition-colors" />
          )}
        </button>
      );
    });
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <Link 
          href="/admin/testimonials"
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Add New Testimonial</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-3xl mx-auto">
        <div className="space-y-6">
          
          {/* Client Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client Name *
            </label>
            <input
              type="text"
              value={formData.clientName}
              onChange={(e) => setFormData({...formData, clientName: e.target.value})}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., John Doe"
            />
          </div>

          {/* Photo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client Photo (Optional)
            </label>
            <ImageUploader
              label="Upload Photo"
              onUpload={handlePhotoUpload}
              existingImage={formData.photo}
              imageType="testimonial"
            />
            <p className="text-xs text-gray-500 mt-1">Recommended: Square image, at least 100x100px</p>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating *
            </label>
            <div className="flex items-center gap-1">
              {renderRatingStars()}
              <span className="ml-2 text-sm text-gray-600">
                ({formData.rating}/5)
              </span>
            </div>
          </div>

          {/* Review */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Review *
            </label>
            <textarea
              value={formData.review}
              onChange={(e) => setFormData({...formData, review: e.target.value})}
              required
              rows="5"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write client's review here..."
            />
            <p className="text-xs text-gray-500 mt-1">
              {formData.review.length} characters
            </p>
          </div>

          {/* Status */}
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

          {/* Preview Card */}
          {(formData.clientName || formData.review || formData.photo) && (
            <div className="mt-8 border-t pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  {formData.photo ? (
                    <img 
                      src={formData.photo} 
                      alt={formData.clientName}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-xs text-gray-500">No photo</span>
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {formData.clientName || 'Client Name'}
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        i < formData.rating ? (
                          <StarIconSolid key={i} className="h-4 w-4 text-yellow-400" />
                        ) : (
                          <StarIcon key={i} className="h-4 w-4 text-gray-300" />
                        )
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  "{formData.review || 'Your review will appear here...'}"
                </p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end gap-4 pt-4">
            <Link
              href="/admin/testimonials"
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Testimonial'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}