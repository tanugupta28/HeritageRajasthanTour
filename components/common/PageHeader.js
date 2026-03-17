import Link from 'next/link';

export default function PageHeader({ title, breadcrumb }) {
  return (
    <section className="relative bg-gray-900 text-white pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/page-header-bg.jpg"
          alt="Page Header"
          className="w-full h-full object-cover opacity-150"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-900/80"></div>
      </div>

      <div className="relative container-custom text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        <div className="flex items-center justify-center text-sm text-gray-300">
          <Link href="/" className="hover:text-orange-500 transition-colors">Home</Link>
          <span className="mx-2">.</span>
          <span className="text-orange-500">{breadcrumb || title}</span>
        </div>
      </div>
    </section>
  );
}