import "../Styles.css";
import { useState, useEffect } from "react"; // CHANGE
import { 
  Users, 
  TrendingUp, 
  UserCheck, 
  FileText, 
  Settings, 
  Home,
  ChevronLeft,
  ChevronRight,
  Sun,
  MoonStar,
  Plus
} from 'lucide-react';

export default function Sidebar() {
  // CHANGE: load from localStorage or default to light (false)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme === "dark"; // true = dark, false = light
  });

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("dashboard");

  // CHANGE: whenever theme changes, save it to localStorage
  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'sales', label: 'Sales', icon: TrendingUp },
    { id: 'agents', label: 'Agents', icon: UserCheck },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={`sidebar-container ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Sidebar */}
      <div className={`sidebar ${isCollapsed ? 'collapsed' : 'expanded'} ${isDarkMode ? 'dark' : 'light'}`}>
        
        {/* Header */}
        <div className={`sidebar-header ${isDarkMode ? 'dark' : 'light'}`}>
          <div className="header-content">
            {!isCollapsed && (
              <div className="header-text">
                <h1 className="header-title">
                  Zervia CRM Pro
                </h1>
                <p className={`header-subtitle ${isDarkMode ? 'dark' : 'light'}`}>Sales Management</p>
              </div>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className={`collapse-btn ${isDarkMode ? 'dark' : 'light'} ${isCollapsed ? 'centered' : 'right'}`}
            >
              {isCollapsed ? (
                <ChevronRight className="chevron-icon" />
              ) : (
                <ChevronLeft className="chevron-icon" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveItem(item.id)}
                className={`nav-item ${isCollapsed ? 'collapsed' : 'expanded'} ${
                  isActive ? 'active' : isDarkMode ? 'dark' : 'light'
                }`}
              >
                <div className="nav-item-content">
                  <Icon className={`nav-icon ${isActive ? 'active' : isDarkMode ? 'dark' : 'light'}`} />
                  {!isCollapsed && (
                    <span className="nav-label">{item.label}</span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Add Lead Button - Context Sensitive */}
        {activeItem === 'leads' && (
          <div className={`add-lead-section ${isCollapsed ? 'collapsed' : 'expanded'}`}>
            <button className={`add-lead-btn ${isCollapsed ? 'collapsed' : 'expanded'}`}>
              <Plus className="plus-icon" />
              {!isCollapsed && <span className="add-lead-text">Add Lead</span>}
            </button>
          </div>
        )}

        {/* Theme Toggle */}
        <div className={`theme-toggle-section ${isCollapsed ? 'collapsed' : 'expanded'} ${isDarkMode ? 'dark' : 'light'}`}>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`theme-toggle-btn ${isDarkMode ? 'dark' : 'light'} ${isCollapsed ? 'collapsed' : 'expanded'}`}
          >
            {isDarkMode ? (
              <>
                <Sun color="#ffcf4d" strokeWidth={1.5} />
                {!isCollapsed && <span className="theme-text">Light Mode</span>}
              </>
            ) : (
              <>
                <MoonStar color="#080808" strokeWidth={1.5} />
                {!isCollapsed && <span className="theme-text">Dark Mode</span>}
              </>
            )}
          </button>
        </div>

        {/* User Profile */}
        <div className={`user-profile ${isDarkMode ? 'dark' : 'light'}`}>
          <div className={`profile-content ${isCollapsed ? 'collapsed' : 'expanded'}`}>
            <div className="profile-avatar">
              <span className="avatar-text">JD</span>
            </div>
            {!isCollapsed && (
              <div className="profile-info">
                <p className={`profile-name ${isDarkMode ? 'dark' : 'light'}`}>John Doe</p>
                <p className={`profile-role ${isDarkMode ? 'dark' : 'light'}`}>Sales Manager</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`main-content ${isDarkMode ? 'dark' : 'light'}`}>
        {/* Content goes here */}
      </div>
    </div>
  );
}
