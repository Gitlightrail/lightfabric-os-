import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children, activeTab, onTabChange }) => {
    // Map tab IDs to titles
    const titles = {
        dashboard: 'Dashboard',
        workloads: 'Active Workloads',
        fabric: 'Fabric Health Status',
        bedrock: 'Bedrock Terminal',
        settings: 'System Settings'
    };

    return (
        <div className="app-layout">
            <Sidebar activeTab={activeTab} onTabChange={onTabChange} />
            <div className="main-content-wrapper">
                <Header title={titles[activeTab] || 'Dashboard'} />
                <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
