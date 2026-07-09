import { useDashboardStore } from '../store/useDashboardStore.js';

export function useThemeChart() {
  const isDarkMode = useDashboardStore((s) => s.isDarkMode);

  return {
    grid: isDarkMode ? '#353437' : '#e2e2e4',
    axis: isDarkMode ? '#c5c9ac' : '#757960',
    text: isDarkMode ? '#e5e1e4' : '#1a1c1d',
    primary: '#d9ff00',
    secondary: isDarkMode ? '#2a2a2c' : '#edeef0',
    tooltipBg: isDarkMode ? '#1a1a1e' : '#ffffff',
    tooltipBorder: isDarkMode ? '#27272c' : '#e0e0e6',
  };
}
