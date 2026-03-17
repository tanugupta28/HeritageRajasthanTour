'use client';
import { useRef, useEffect, forwardRef } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';

// ReactQuill ko dynamic import karo with SSR disabled
const ReactQuill = dynamic(
  async () => {
    const { default: RQ } = await import('react-quill');
    
    // Create a wrapper component that uses useRef instead of findDOMNode
    const QuillWrapper = forwardRef((props, ref) => {
      const quillRef = useRef(null);
      
      useEffect(() => {
        if (ref) {
          if (typeof ref === 'function') {
            ref(quillRef.current);
          } else {
            ref.current = quillRef.current;
          }
        }
      }, [ref]);
      
      return <RQ ref={quillRef} {...props} />;
    });
    
    QuillWrapper.displayName = 'QuillWrapper';
    return QuillWrapper;
  },
  { 
    ssr: false,
    loading: () => (
      <div className="h-48 bg-gray-100 animate-pulse rounded flex items-center justify-center">
        <span className="text-gray-400">Loading editor...</span>
      </div>
    )
  }
);

const modules = {
  toolbar: [
    [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'indent': '-1'}, { 'indent': '+1' }],
    ['link', 'image'],
    [{ 'color': [] }, { 'background': [] }],
    ['clean']
  ],
};

const formats = [
  'header',
  'bold', 'italic', 'underline', 'strike',
  'list', 'bullet', 'indent',
  'link', 'image',
  'color', 'background'
];

export default function CKEditor({ value, onChange, placeholder }) {
  return (
    <div className="bg-white border rounded-lg">
      <ReactQuill
        theme="snow"
        value={value || ''}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        className="h-48 mb-12"
      />
    </div>
  );
}