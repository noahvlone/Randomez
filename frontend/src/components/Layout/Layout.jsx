import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import { Toaster } from 'react-hot-toast';

export default function Layout() {
    const location = useLocation();
    const isChatPage = location.pathname === '/chat';

    return (
        <div className="h-screen bg-dark-950 flex flex-col" style={{ overflow: 'hidden' }}>
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: '#1e293b',
                        color: '#f8fafc',
                        border: '1px solid #334155'
                    },
                    success: {
                        iconTheme: {
                            primary: '#a855f7',
                            secondary: '#f8fafc'
                        }
                    }
                }}
            />

            <Navbar />

            {/* Main content */}
            <main
                className="flex-1 pt-16"
                style={{
                    overflow: isChatPage ? 'hidden' : 'auto',
                    height: 'calc(100vh - 0px)'
                }}
            >
                <div
                    className={`h-full px-4 lg:px-8 ${isChatPage ? '' : 'max-w-7xl mx-auto py-4 overflow-y-auto'}`}
                    style={{ height: '100%' }}
                >
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
