import dbConnect from '@/lib/dbConnect';
import Blog from '@/models/Blog';
import PageHeader from '@/components/common/PageHeader';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import Link from 'next/link';
import { CalendarIcon, UserIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
import { notFound } from 'next/navigation';

// ✅ Metadata function - SEO ke liye best practice
export async function generateMetadata({ params }) {
  const { slug } = await params;
  await dbConnect();
  const blog = await Blog.findOne({ slug, status: 'Published' }).lean();

  if (!blog) return { title: 'Blog Not Found' };

  return {
    title: blog.seoTitle || blog.blogTitle,
    description: blog.seoDescription || blog.content?.substring(0, 160),
    openGraph: {
      title: blog.blogTitle,
      description: blog.content?.substring(0, 160),
      images: [{ url: blog.bigImage || blog.smallImage }],
    },
  };
}

export default async function BlogDetail({ params }) {
  const { slug } = await params;
  await dbConnect();
  const blog = await Blog.findOne({ slug, status: 'Published' }).lean();
  if (!blog) notFound();

  const formattedDate = blog.publishDate
    ? new Date(blog.publishDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    : '';

  return (
    <>
      <main>
        <Navbar />
        <PageHeader title={blog.blogTitle} breadcrumb="Blog" />

        <section className="py-12 bg-white">
          <div className="container-custom max-w-4xl">
            {/* Meta Info */}
            <div className="flex items-center justify-center space-x-6 text-gray-500 text-sm mb-8">
              <div className="flex items-center">
                <CalendarIcon className="h-4 w-4 mr-1" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center">
                <UserIcon className="h-4 w-4 mr-1" />
                <span>{blog.author || 'Admin'}</span>
              </div>
              <div className="flex items-center">
                <ChatBubbleLeftIcon className="h-4 w-4 mr-1" />
                <span>2 Comments</span>
              </div>
            </div>

            {/* Featured Image */}
            {blog.bigImage && (
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                <img src={blog.bigImage} alt={blog.blogTitle} className="w-full h-auto" />
              </div>
            )}

            {/* Content */}
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* Share & Navigation */}
            <div className="mt-12 pt-6 border-t border-gray-200">
              <Link href="/blog" className="text-orange-500 hover:text-orange-600 font-semibold">
                ← Back to Blog
              </Link>
            </div>
          </div>
        </section>
        <Footer/>
      </main>
    </>
  );
}