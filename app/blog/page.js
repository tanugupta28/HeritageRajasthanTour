import dbConnect from '@/lib/dbConnect';
import Blog from '@/models/Blog';
import PageHeader from '@/components/common/PageHeader';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import Link from 'next/link';
import { CalendarIcon, UserIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';

export default async function BlogPage() {
  await dbConnect();
  const blogs = await Blog.find({ status: 'Published' }).sort({ publishDate: -1 });

  const formatDate = (date) => {
    const d = new Date(date);
    const month = d.toLocaleString('default', { month: 'short' }).toUpperCase();
    const day = d.getDate();
    return { month, day };
  };

  return (
    <main>
        <Navbar />
      <PageHeader title="News & Articles" breadcrumb="News" />
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => {
              const { month, day } = formatDate(blog.publishDate);
              return (
                <Link
                  key={blog._id}
                  href={`/blog/${blog.slug}`}
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={blog.smallImage || blog.featuredImage}
                      alt={blog.blogTitle}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-gray-500 text-sm mb-3">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      <span className="font-medium">{month} {day}</span>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm mb-3 space-x-4">
                      <div className="flex items-center">
                        <UserIcon className="h-4 w-4 mr-1" />
                        <span>{blog.author || 'Admin'}</span>
                      </div>
                      <div className="flex items-center">
                        <ChatBubbleLeftIcon className="h-4 w-4 mr-1" />
                        <span>2 Comments</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-500 transition-colors">
                      {blog.blogTitle}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}