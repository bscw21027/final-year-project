import React from 'react';
import { MdRefresh } from 'react-icons/md';

interface RefreshButtonProps {
  onRefresh: () => void;
  loading?: boolean;
  className?: string;
}

const RefreshButton: React.FC<RefreshButtonProps> = ({ onRefresh, loading = false, className = '' }) => {
  return (
    <button
      type="button"
      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-100 hover:bg-blue-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-blue-700 dark:text-gray-100 text-xs font-semibold shadow transition disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      onClick={onRefresh}
      disabled={loading}
      aria-label="Refresh products"
    >
      <span className="text-base animate-spin" style={{ display: loading ? 'inline-block' : 'none' }}>
        <MdRefresh />
      </span>
      <span className={loading ? 'opacity-60' : ''}>
        {!loading && <MdRefresh className="text-base" />} Refresh
      </span>
    </button>
  );
};

export default RefreshButton;
