'use client';
import { useState, useEffect } from 'react';
import { 
  CurrencyRupeeIcon,
  UserGroupIcon,
  MapIcon,
  TruckIcon,
  DocumentTextIcon,
  PhotoIcon,
  StarIcon,
  EnvelopeIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { format } from 'date-fns';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEnquiries: 0,
    newEnquiries: 0,
    totalDestinations: 0,
    totalTours: 0,
    totalBlogs: 0,
    totalGallery: 0,
    totalTestimonials: 0,
    totalPages: 0
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [enquiryData, setEnquiryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch all stats in parallel
      const [enquiries, destinations, tours, blogs, gallery, testimonials, pages] = await Promise.all([
        fetch('/api/admin/enquiries').then(res => res.json()),
        fetch('/api/admin/destinations').then(res => res.json()),
        fetch('/api/admin/tours').then(res => res.json()),
        fetch('/api/admin/blogs').then(res => res.json()),
        fetch('/api/admin/gallery').then(res => res.json()),
        fetch('/api/admin/testimonials').then(res => res.json()),
        fetch('/api/admin/pages').then(res => res.json())
      ]);

      // Calculate stats
      const today = new Date().toDateString();
      const newEnquiriesToday = enquiries.filter(e => 
        new Date(e.createdAt).toDateString() === today && e.status === 'New'
      ).length;

      setStats({
        totalEnquiries: enquiries.length,
        newEnquiries: newEnquiriesToday,
        totalDestinations: destinations.length,
        totalTours: tours.length,
        totalBlogs: blogs.length,
        totalGallery: gallery.length,
        totalTestimonials: testimonials.length,
        totalPages: pages.length
      });

      // Generate enquiry trend data
      const last7Days = [...Array(7)].map((_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dayEnquiries = enquiries.filter(e => 
          new Date(e.createdAt).toDateString() === date.toDateString()
        ).length;
        return {
          date: format(date, 'dd MMM'),
          enquiries: dayEnquiries,
          new: enquiries.filter(e => 
            new Date(e.createdAt).toDateString() === date.toDateString() && e.status === 'New'
          ).length
        };
      }).reverse();

      setEnquiryData(last7Days);

      // Recent activities
      const activities = [
        ...enquiries.slice(0, 3).map(e => ({
          type: 'enquiry',
          title: `New enquiry from ${e.name}`,
          time: e.createdAt,
          status: e.status
        })),
        ...tours.slice(0, 2).map(t => ({
          type: 'tour',
          title: `Tour added: ${t.tourName}`,
          time: t.createdAt
        })),
        ...destinations.slice(0, 2).map(d => ({
          type: 'destination',
          title: `Destination updated: ${d.destinationName}`,
          time: d.updatedAt
        }))
      ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 5);

      setRecentActivities(activities);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Colors for charts
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  // Stats cards data
  const statCards = [
    {
      title: 'Total Enquiries',
      value: stats.totalEnquiries,
      change: '+12%',
      icon: EnvelopeIcon,
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'New Today',
      value: stats.newEnquiries,
      change: stats.newEnquiries > 0 ? '+3' : '0',
      icon: ArrowTrendingUpIcon,
      color: 'from-green-500 to-green-600',
      textColor: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Destinations',
      value: stats.totalDestinations,
      change: '+5',
      icon: MapIcon,
      color: 'from-purple-500 to-purple-600',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Tours',
      value: stats.totalTours,
      change: '+8',
      icon: TruckIcon,
      color: 'from-orange-500 to-orange-600',
      textColor: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Blogs',
      value: stats.totalBlogs,
      change: '+3',
      icon: DocumentTextIcon,
      color: 'from-pink-500 to-pink-600',
      textColor: 'text-pink-600',
      bgColor: 'bg-pink-100'
    },
    {
      title: 'Gallery',
      value: stats.totalGallery,
      change: '+15',
      icon: PhotoIcon,
      color: 'from-indigo-500 to-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    },
    {
      title: 'Testimonials',
      value: stats.totalTestimonials,
      change: '+2',
      icon: StarIcon,
      color: 'from-yellow-500 to-yellow-600',
      textColor: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Pages',
      value: stats.totalPages,
      change: '+1',
      icon: DocumentTextIcon,
      color: 'from-teal-500 to-teal-600',
      textColor: 'text-teal-600',
      bgColor: 'bg-teal-100'
    }
  ];

  // Pie chart data
  const pieData = [
    { name: 'Destinations', value: stats.totalDestinations },
    { name: 'Tours', value: stats.totalTours },
    { name: 'Blogs', value: stats.totalBlogs },
    { name: 'Gallery', value: stats.totalGallery }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="mt-4 text-gray-600 font-medium">Loading dashboard...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-blue-100 mt-2">Welcome back! Here's what's happening with your website today.</p>
        <div className="mt-4 flex gap-4">
          <div className="bg-white/20 rounded-lg px-4 py-2 backdrop-blur-sm">
            <span className="text-sm opacity-90">Last updated</span>
            <p className="font-semibold">{format(new Date(), 'dd MMM yyyy, hh:mm a')}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <span className={`text-sm font-medium ${
                        stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                      <span className="text-xs text-gray-500 ml-2">vs last month</span>
                    </div>
                  </div>
                  <div className={`${stat.bgColor} p-4 rounded-xl`}>
                    <Icon className={`h-8 w-8 ${stat.textColor}`} />
                  </div>
                </div>
              </div>
              <div className={`h-1 w-full bg-gradient-to-r ${stat.color}`}></div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enquiry Trend Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Enquiry Trend</h2>
            <div className="flex gap-2">
              {['week', 'month', 'year'].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                    selectedPeriod === period
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={enquiryData}>
              <defs>
                <linearGradient id="enquiryGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Area
                type="monotone"
                dataKey="enquiries"
                stroke="#3B82F6"
                strokeWidth={2}
                fill="url(#enquiryGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Distribution Pie Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Content Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Second Row Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enquiry Status Bar Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Enquiry Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={enquiryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Legend />
              <Bar dataKey="new" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="enquiries" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Recent Activities</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className={`p-2 rounded-lg ${
                  activity.type === 'enquiry' ? 'bg-blue-100' :
                  activity.type === 'tour' ? 'bg-green-100' :
                  activity.type === 'destination' ? 'bg-purple-100' :
                  'bg-orange-100'
                }`}>
                  {activity.type === 'enquiry' && <EnvelopeIcon className="h-5 w-5 text-blue-600" />}
                  {activity.type === 'tour' && <TruckIcon className="h-5 w-5 text-green-600" />}
                  {activity.type === 'destination' && <MapIcon className="h-5 w-5 text-purple-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">
                      {format(new Date(activity.time), 'hh:mm a')}
                    </span>
                    {activity.status && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        activity.status === 'New' ? 'bg-blue-100 text-blue-700' :
                        activity.status === 'Read' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {activity.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {[
            { name: 'Add Destination', icon: MapIcon, color: 'bg-purple-500', href: '/admin/destinations/new' },
            { name: 'Add Tour', icon: TruckIcon, color: 'bg-orange-500', href: '/admin/tours/new' },
            { name: 'Write Blog', icon: DocumentTextIcon, color: 'bg-pink-500', href: '/admin/blogs/new' },
            { name: 'Upload Image', icon: PhotoIcon, color: 'bg-indigo-500', href: '/admin/gallery/new' },
            { name: 'Add Testimonial', icon: StarIcon, color: 'bg-yellow-500', href: '/admin/testimonials/new' },
            { name: 'View Enquiries', icon: EnvelopeIcon, color: 'bg-blue-500', href: '/admin/enquiries' },
            { name: 'Settings', icon: ArrowTrendingUpIcon, color: 'bg-teal-500', href: '/admin/settings' },
            { name: 'Pages', icon: DocumentTextIcon, color: 'bg-green-500', href: '/admin/pages' }
          ].map((action, index) => {
            const Icon = action.icon;
            return (
              <a
                key={index}
                href={action.href}
                className="group flex flex-col items-center p-4 rounded-xl hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`${action.color} p-3 rounded-xl text-white mb-2 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs text-center text-gray-600 font-medium">{action.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}