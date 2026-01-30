import React from 'react';
import { LayoutDashboard, Server, Activity, Settings, TerminalSquare, LogOut } from 'lucide-react';

const Sidebar = ({ activeTab, onTabChange }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'workloads', label: 'Workloads', icon: Server },
        { id: 'fabric', label: 'Fabric Status', icon: Activity },
        { id: 'bedrock', label: 'Bedrock CLI', icon: TerminalSquare },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="logo-text">LightFabric <span style={{ color: 'var(--accent-primary)' }}>OS</span></div>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <a
                            key={item.id}
                            href="#"
                            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={(e) => {
                                e.preventDefault();
                                onTabChange(item.id);
                            }}
                        >
                            <Icon size={18} />
                            <span>{item.label}</span>
                        </a>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-[var(--border-subtle)]">
                <a href="#" className="nav-item text-red-500 hover:text-red-400">
                    <LogOut size={18} />
                    <span>Disconnect</span>
                </a>
            </div>
        </div>
    );
};

export default Sidebar;
