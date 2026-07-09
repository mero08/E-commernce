import { NavLink, Outlet } from 'react-router-dom';
import { useDashboardStore } from '../../store/useDashboardStore.js';

const navItems = [
  { to: '/', label: 'Overview', end: true },
  { to: '/products', label: 'Products' },
  { to: '/orders', label: 'Orders' },
  { to: '/customers', label: 'Customers' },
];

export default function AppLayout() {
  const { isDarkMode, toggleTheme } = useDashboardStore();

  return (
    <div className="min-h-screen bg-background text-on-surface overflow-x-hidden">
      <header className="sticky top-0 z-50 w-full bg-surface border-b border-outline-variant flex justify-between items-center px-margin-edge py-sm">
        <div className="flex items-center gap-md">
          <span className="text-2xl font-black tracking-tighter text-on-surface dark:font-display">
            E-commerce Dashboard
          </span>
          <nav className="hidden md:flex items-center gap-md ml-xl">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `pb-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-on-primary-container border-b-2 border-primary font-bold'
                      : 'text-on-surface-variant hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-sm">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-xs rounded-full hover:bg-surface-container transition-colors"
            aria-label="Toggle theme"
          >
            <span className="material-symbols-outlined text-on-surface-variant">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <button type="button" className="p-xs rounded-full hover:bg-surface-container transition-colors relative">
            <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary-container rounded-full border border-surface" />
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant ml-xs bg-surface-container-high" />
        </div>
      </header>
      <main className="px-margin-edge py-lg max-w-[1440px] mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
