import { Menu } from 'lucide-react';

const Header = ({ isSidebarOpen, onMenuClick }) => {
  return (
    <div className="bg-[#CAD2C5] w-full h-53px p-3 flex items-center gap-3 border-b border-gray-400">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isSidebarOpen}
        aria-controls="dashboard-sidebar"
        className="lg:hidden"
      >
        <Menu size={24} />
      </button>

      <h1 className="text-[#B6AD90] text-xl font-bold heading">
        Apply<span className="text-[#354F52]">Flow</span>
      </h1>
    </div>
  )
}

export default Header
