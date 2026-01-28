import React, { useState, useEffect } from 'react';
import {
    Droplets,
    LayoutDashboard,
    Map,
    AlertTriangle,
    BarChart3,
    Settings,
    Menu,
    Sun,
    Moon,
    Info,
    ChevronLeft,
    Users,
    TrendingUp
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface SidebarItemProps {
    icon: React.ElementType;
    label: string;
    active?: boolean;
    collapsed?: boolean;
    onClick?: () => void;
}

const SidebarItem = ({ icon: Icon, label, active, collapsed, onClick }: SidebarItemProps) => (
    <button
        onClick={onClick}
        className={cn(
            "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-300 group relative",
            active
                ? "bg-primary text-white shadow-lg shadow-primary/30"
                : "text-foreground/50 hover:bg-primary/10 hover:text-primary"
        )}
    >
        <Icon size={20} className={cn("shrink-0 transition-transform duration-300", active ? "scale-110" : "group-hover:scale-110")} />
        {!collapsed && <span className="font-semibold whitespace-nowrap">{label}</span>}
        {active && collapsed && (
            <div className="absolute right-0 w-1 h-6 bg-white rounded-l-full" />
        )}
    </button>
);

interface LayoutProps {
    children: React.ReactNode;
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export const Layout = ({ children, activeTab, setActiveTab }: LayoutProps) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    const sidebarContent = (
        <div className="flex flex-col h-full p-4 relative">
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-20 bg-primary text-white p-1 rounded-full shadow-lg hover:scale-110 transition-transform hidden lg:flex z-50"
            >
                <ChevronLeft size={16} className={cn("transition-transform duration-500", isCollapsed && "rotate-180")} />
            </button>

            <div className="flex items-center gap-4 px-2 mb-12 h-16">
                <div className="bg-primary p-3 rounded-2xl text-white shadow-xl shadow-primary/40 rotate-12 group-hover:rotate-0 transition-transform">
                    <Droplets size={24} />
                </div>
                {(!isCollapsed || isMobileMenuOpen) && (
                    <div className="flex flex-col">
                        <h1 className="text-2xl font-black tracking-tight text-primary font-display leading-none">WaterWatch</h1>
                        <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em]">Conservation AI</span>
                    </div>
                )}
            </div>

            <nav className="flex-1 space-y-3">
                <SidebarItem
                    icon={LayoutDashboard}
                    label="Overview"
                    active={activeTab === 'Overview'}
                    collapsed={isCollapsed && !isMobileMenuOpen}
                    onClick={() => { setActiveTab('Overview'); setIsMobileMenuOpen(false); }}
                />
                <SidebarItem
                    icon={Map}
                    label="Areas"
                    active={activeTab === 'Areas'}
                    collapsed={isCollapsed && !isMobileMenuOpen}
                    onClick={() => { setActiveTab('Areas'); setIsMobileMenuOpen(false); }}
                />
                <SidebarItem
                    icon={BarChart3}
                    label="Analytics"
                    active={activeTab === 'Analytics'}
                    collapsed={isCollapsed && !isMobileMenuOpen}
                    onClick={() => { setActiveTab('Analytics'); setIsMobileMenuOpen(false); }}
                />
                <SidebarItem
                    icon={AlertTriangle}
                    label="Leaks"
                    active={activeTab === 'Leaks'}
                    collapsed={isCollapsed && !isMobileMenuOpen}
                    onClick={() => { setActiveTab('Leaks'); setIsMobileMenuOpen(false); }}
                />
                <SidebarItem
                    icon={TrendingUp}
                    label="Forecast"
                    active={activeTab === 'Forecast'}
                    collapsed={isCollapsed && !isMobileMenuOpen}
                    onClick={() => { setActiveTab('Forecast'); setIsMobileMenuOpen(false); }}
                />
                <SidebarItem
                    icon={Users}
                    label="Community"
                    active={activeTab === 'Community'}
                    collapsed={isCollapsed && !isMobileMenuOpen}
                    onClick={() => { setActiveTab('Community'); setIsMobileMenuOpen(false); }}
                />
            </nav>

            <div className="pt-6 border-t border-border space-y-3">
                <SidebarItem
                    icon={isDark ? Sun : Moon}
                    label={isDark ? "Light Mode" : "Dark Mode"}
                    collapsed={isCollapsed && !isMobileMenuOpen}
                    onClick={() => setIsDark(!isDark)}
                />
                <SidebarItem icon={Settings} label="Settings" collapsed={isCollapsed && !isMobileMenuOpen} />
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-background text-foreground transition-colors duration-500 font-sans">
            {/* Desktop Sidebar - In document flow */}
            <aside
                className={cn(
                    "hidden lg:flex shrink-0 transition-all duration-500 ease-in-out border-r border-border glass",
                    isCollapsed ? "w-20" : "w-72"
                )}
            >
                {sidebarContent}
            </aside>

            {/* Mobile Sidebar - Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
                        />
                        <motion.aside
                            initial={{ x: -300 }}
                            animate={{ x: 0 }}
                            exit={{ x: -300 }}
                            className="fixed inset-y-0 left-0 w-72 bg-card border-r border-border z-[70] lg:hidden flex flex-col"
                        >
                            {sidebarContent}
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 min-h-screen">
                <header className="h-20 border-b border-border/50 bg-background/80 backdrop-blur-xl flex items-center justify-between px-8 sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-3 hover:bg-primary/10 rounded-2xl text-foreground lg:hidden"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="flex flex-col">
                            <h2 className="text-xl font-black font-display tracking-tight uppercase tracking-[0.05em]">{activeTab}</h2>
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-status-normal rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                                <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">System Live</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-4 px-5 py-2.5 bg-card border border-border rounded-2xl shadow-sm">
                            <div className="flex flex-col items-end leading-none gap-1">
                                <span className="text-[9px] font-black text-foreground/30 uppercase tracking-widest">Server Latency</span>
                                <span className="text-sm font-black font-mono text-primary">24ms</span>
                            </div>
                            <div className="w-[1px] h-8 bg-border/50" />
                            <div className="p-1.5 bg-foreground/5 rounded-lg text-foreground/30 hover:text-primary transition-colors cursor-pointer">
                                <Info size={16} />
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-6 md:p-10 lg:p-12 max-w-[1600px] mx-auto w-full overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
};

// Required for mobile sidebar animations
import { motion, AnimatePresence } from 'framer-motion';
