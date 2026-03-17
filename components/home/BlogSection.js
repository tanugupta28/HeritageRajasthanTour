'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { UserIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';

export default function BlogSection() {

const [blogs, setBlogs] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
fetchBlogs();
}, []);

const fetchBlogs = async () => {
try {
const res = await fetch('/api/web/blogs');
const data = await res.json();
setBlogs(data);
} catch (error) {
console.error('Error fetching blogs:', error);
} finally {
setLoading(false);
}
};

// fallback data
const fallbackBlogs = [
{
_id: '1',
blogTitle: 'Things to See and Do When Visiting Japan',
slug: 'things-to-see-japan',
smallImage: '/images/blog/japan.jpg',
publishDate: new Date('2023-08-28'),
author: 'Admin',
commentsCount: 2,
},
{
_id: '2',
blogTitle: 'Journeys are Best Measured in New Friends',
slug: 'journeys-best-measured',
smallImage: '/images/blog/friends.jpg',
publishDate: new Date('2023-08-28'),
author: 'Admin',
commentsCount: 2,
},
{
_id: '3',
blogTitle: 'Travel the Most Beautiful Places in the World',
slug: 'beautiful-places',
smallImage: '/images/blog/beautiful.jpg',
publishDate: new Date('2023-08-28'),
author: 'Admin',
commentsCount: 2,
},
];

const displayBlogs = blogs.length > 0 ? blogs : fallbackBlogs;

const formatDate = (dateString) => {
const date = new Date(dateString);
const month = date.toLocaleString('default', { month: 'short' }).toUpperCase();
const day = date.getDate();
return { month, day };
};

if (loading) {
return ( <section className="py-24 bg-white"> <div className="container mx-auto">
Loading... </div> </section>
);
}

return (


<section className="relative py-24 bg-white overflow-hidden">

  {/* right side background color */}
  <div className="absolute top-0 right-0 w-1/2 h-full bg-[#f6f3ee]"></div>

  <div className="container mx-auto px-6 relative">

    {/* header */}
    <div className="flex flex-wrap items-center justify-between mb-14">

      <div>
        <span className="text-orange-500 font-semibold uppercase tracking-wider">
          From the blog post
        </span>

        <h2 className="text-4xl font-bold text-gray-900 mt-2">
          News & Articles
        </h2>
      </div>

      <Link
        href="/blog"
        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-full transition"
      >
        VIEW ALL POSTS
      </Link>

    </div>


    {/* blog grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

      {displayBlogs.map((blog) => {

        const { month, day } = formatDate(blog.publishDate);

        return (

          <Link
            key={blog._id}
            href={`/blog/${blog.slug}`}
            className="group block"
          >

            {/* image */}
            <div className="relative overflow-hidden rounded-xl group">

  {/* Image */}
  <img
    src={blog.smallImage || blog.featuredImage || '/images/placeholder.jpg'}
    alt={blog.blogTitle}
    className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-110"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/40 translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500"></div>

  {/* Plus Icon */}
  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">

    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-orange-500 text-2xl font-bold shadow-lg">
      +
    </div>

  </div>

  {/* Date Badge */}
  <div className="absolute bottom-4 right-4 bg-orange-500 text-white text-center px-3 py-2 rounded">
    <div className="text-lg font-bold leading-none">{day}</div>
    <div className="text-xs uppercase">{month}</div>
  </div>

</div>

            {/* content below image */}
            <div className="mt-4">

              {/* admin + comments */}
              <div className="flex items-center text-gray-500 text-sm mb-2 space-x-6">

                <div className="flex items-center">
                  <UserIcon className="h-4 w-4 mr-1" />
                  <span>{blog.author || 'Admin'}</span>
                </div>

                {/* <div className="flex items-center">
                  <ChatBubbleLeftIcon className="h-4 w-4 mr-1" />
                  <span>{blog.commentsCount || 2} Comments</span>
                </div> */}

              </div>


              {/* title */}
             <h3 className="text-2xl font-semibold text-gray-900 leading-snug group-hover:text-orange-500 transition">
  {blog.blogTitle}
</h3>

            </div>

          </Link>

        );

      })}

    </div>

  </div>

</section>


);

}
