import React from 'react';
import { Bell, User } from 'lucide-react';
import Button from './Button';

const Header = ({ title }) => {
    return (
        <header className="top-header">
            <h2 className="header-title">System / {title}</h2>

            <div className="header-actions">
                <button className="btn btn-ghost p-2 rounded-full">
                    <Bell size={20} />
                </button>
                <div className="flex items-center gap-2 pl-4 border-l border-[var(--border-subtle)]">
                    <div className="text-right hidden md:block">
                        <div className="text-sm font-medium text-[var(--text-primary)]">Admin User</div>
                        <div className="text-xs text-[var(--text-secondary)]">Ops Team</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center border border-[var(--border-subtle)]">
                        <User size={16} />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
