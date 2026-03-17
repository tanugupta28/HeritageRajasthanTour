'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  MapIcon,
  TruckIcon,
  EnvelopeIcon,
  DocumentTextIcon,
  PhotoIcon,
  StarIcon,
  DocumentDuplicateIcon,
  UsersIcon,
  Cog6ToothIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const menuItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: HomeIcon },
  { name: 'Destinations', href: '/admin/destinations', icon: MapIcon },
  { name: 'Tours', href: '/admin/tours', icon: TruckIcon },
  { name: 'Enquiries', href: '/admin/enquiries', icon: EnvelopeIcon },
  { name: 'Blogs', href: '/admin/blogs', icon: DocumentTextIcon },
  { name: 'Gallery', href: '/admin/gallery', icon: PhotoIcon },
  { name: 'Testimonials', href: '/admin/testimonials', icon: StarIcon },
  { name: 'Pages', href: '/admin/pages', icon: DocumentDuplicateIcon },
  // { name: 'Users', href: '/admin/users', icon: UsersIcon },
  { name: 'Settings', href: '/admin/settings', icon: Cog6ToothIcon },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900 bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full bg-gray-900 text-white 
        transition-all duration-300 z-30
        ${sidebarOpen ? 'w-64' : 'w-20'}
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo area */}
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          {sidebarOpen ? (
            <h1 className="text-xl font-bold">Travel Admin</h1>
          ) : (
            <h1 className="text-xl font-bold mx-auto">TA</h1>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)} 
            className="text-gray-400 hover:text-white lg:hidden"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center px-4 py-3 mb-1 transition-colors
                  ${isActive 
                    ? 'bg-gray-800 border-l-4 border-blue-500' 
                    : 'hover:bg-gray-800'
                  }
                `}
              >
                <Icon className={`h-6 w-6 ${!sidebarOpen && 'mx-auto'}`} />
                {sidebarOpen && <span className="ml-3">{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}