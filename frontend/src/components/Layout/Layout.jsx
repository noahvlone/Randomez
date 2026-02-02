import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import { Toaster } from 'react-hot-toast';

export default function Layout() {
    const location = useLocation();
    const isChatPage = location.pathname === '/chat';

    return (
        <div className={`min-h-screen bg-dark-950 flex flex-col ${isChatPage ? 'h-screen overflow-hidden' : ''}`}>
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
            <main className={`flex-1 pt-16 ${isChatPage ? 'overflow-hidden' : 'pb-8'}`}>
                <div className={`h-full px-4 lg:px-8 ${isChatPage ? '' : 'max-w-7xl mx-auto py-4'}`}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
