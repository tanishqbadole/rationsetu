import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-600">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-blue-600">RationSetu</h3>
            <p className="text-sm">Simplifying access to essential rations.</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-1">
              <li><Link to="#" className="hover:text-blue-500">Contact</Link></li>
              <li><Link to="#" className="hover:text-blue-500">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <p className="text-sm">Email: support@rationsetu.com</p>
            <p className="text-sm">Phone: +1 (123) 456-7890</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm">&copy; {new Date().getFullYear()} RationSetu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
