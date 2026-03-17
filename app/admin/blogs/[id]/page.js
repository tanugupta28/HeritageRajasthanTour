'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { toast } from 'react-hot-toast';
import ImageUploader from '@/components/admin/ImageUploader';
import TipTapEditor from '@/components/admin/TipTapEditor';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function EditBlog() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;
  
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [formData, setFormData] = useState({
    blogTitle: '',
    slug: '',
    category: '',
    smallImage: '',
    bigImage: '',
    content: '',
    status: 'Draft',
    seoTitle: '',
    seoDescription: '',
    publishDate: ''
  });

  useEffect(() => {
    if (id) {
      fetchBlog();
    }
  }, [id]);

  const fetchBlog = async () => {
    try {
      const response = await fetch(`/api/admin/blogs/${id}`);
      const data = await response.json();
      
      // Format date for input
      if (data.publishDate) {
        data.publishDate = new Date(data.publishDate).toISOString().split('T')[0];
      }
      
      setFormData(data);
    } catch (error) {
      console.error('Fetch error:', error);
      toast.error('Error fetching blog');
    } finally {
      setFetchLoading(false);
    }
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      blogTitle: title,
      slug: generateSlug(title)
    });
  };

  // Separate handlers for different images
  const handleSmallImageUpload = (url) => {
    setFormData({
      ...formData,
      smallImage: url
    });
  };

  const handleBigImageUpload = (url) => {
    setFormData({
      ...formData,
      bigImage: url
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate both images
    if (!formData.smallImage) {
      toast.error('Small image (thumbnail) is required');
      return;
    }
    
    if (!formData.bigImage) {
      toast.error('Big image (featured) is required');
      return;
    }
    
    setLoading(true);

    try {
      const response = await fetch(`/api/admin/blogs/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Blog updated successfully');
        router.push('/admin/blogs');
      } else {
        toast.error(data.message || 'Update failed');
      }
    } catch (error) {
      toast.error('Error updating blog');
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
    <div className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <Link 
          href="/admin/blogs"
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Blog: {formData.blogTitle}</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left Column */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Title *
              </label>
              <input
                type="text"
                value={formData.blogTitle}
                onChange={handleTitleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Publish Date *
                </label>
                <input
                  type="date"
                  value={formData.publishDate}
                  onChange={(e) => setFormData({...formData, publishDate: e.target.value})}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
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
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Column - Images */}
          <div className="space-y-6">
            <ImageUploader
              label="Small Image (Thumbnail) *"
              onUpload={handleSmallImageUpload}
              existingImage={formData.smallImage}
              imageType="small"
            />

            <ImageUploader
              label="Big Image (Featured) *"
              onUpload={handleBigImageUpload}
              existingImage={formData.bigImage}
              imageType="big"
            />

            {/* Image Status Indicators */}
            <div className="text-sm space-y-1 bg-gray-50 p-3 rounded-lg">
              <p className="font-medium text-gray-700 mb-2">Image Status:</p>
              {formData.smallImage ? (
                <p className="text-green-600 flex items-center gap-1">
                  <span>✅</span> Small image uploaded
                </p>
              ) : (
                <p className="text-red-600 flex items-center gap-1">
                  <span>⚠️</span> Small image required
                </p>
              )}
              {formData.bigImage ? (
                <p className="text-green-600 flex items-center gap-1">
                  <span>✅</span> Big image uploaded
                </p>
              ) : (
                <p className="text-red-600 flex items-center gap-1">
                  <span>⚠️</span> Big image required
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Content *
          </label>
          <TipTapEditor
            value={formData.content}
            onChange={(value) => setFormData({...formData, content: value})}
          />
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
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6 flex justify-end gap-4">
          <Link
            href="/admin/blogs"
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Blog'}
          </button>
        </div>
      </form>
    </div>
  );
}