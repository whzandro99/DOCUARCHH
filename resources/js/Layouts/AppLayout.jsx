
import { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

export default function AppLayout({ children, title = 'DOCUARCH' }) {
    const page = usePage();
    const { url, props } = page;
    const auth = props?.auth;
    const role = auth?.user?.role;

    const [menuOpen, setMenuOpen] = useState(false);

    const linkStyle = (path) =>
        `block rounded-lg px-4 py-3 text-sm font-medium transition ${
            url.startsWith(path)
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800'
        }`;

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Mobile Overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 md:hidden"
                    onClick={closeMenu}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col overflow-y-auto bg-slate-900 text-white transition-transform duration-300 md:sticky md:top-0 md:z-30 md:translate-x-0 ${
                    menuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {/* Logo */}
                <div className="flex items-center justify-between border-b border-slate-700 p-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-xl font-bold">
                            D
                        </div>

                        <div>
                            <h1 className="text-lg font-bold">DOCUARCH</h1>
                            <p className="text-xs text-slate-400">
                                Document Archiving System
                            </p>
                        </div>
                    </div>

                    {/* Mobile Close Button */}
                    <button
                        type="button"
                        onClick={closeMenu}
                        className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
                        aria-label="Close navigation menu"
                    >
                        ✕
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4">
                    <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-slate-400">
                        WORKSPACE
                    </p>

                    <div className="space-y-2">
                        <Link
                            href="/dashboard"
                            onClick={closeMenu}
                            className={linkStyle('/dashboard')}
                        >
                            Dashboard
                        </Link>

                        <Link
                            href="/manual"
                            onClick={closeMenu}
                            className={linkStyle('/manual')}
                        >
                            User Manual
                        </Link>

                        <Link
                            href="/documents"
                            onClick={closeMenu}
                            className={linkStyle('/documents')}
                        >
                            Documents
                        </Link>
                        {/* Requester Submission Links */}
{role === 'requester' && (
    <>
        <Link
            href="/submissions"
            onClick={closeMenu}
            className={linkStyle('/submissions')}
        >
            My Submissions
        </Link>

        <Link
            href="/submissions/create"
            onClick={closeMenu}
            className={linkStyle('/submissions/create')}
        >
            Submit Document
        </Link>
    </>
)}

{/* Admin and Personnel Review Link */}
{(role === 'admin' || role === 'personnel') && (
    <Link
        href="/submissions/review"
        onClick={closeMenu}
        className={linkStyle('/submissions/review')}
    >
        Review Submissions
    </Link>
)}

                        {(role === 'admin' || role === 'personnel') && (
                            <Link
                                href="/reports"
                                onClick={closeMenu}
                                className={linkStyle('/reports')}
                            >
                                Reports
                            </Link>
                        )}

                        {role === 'admin' && (
                            <Link
                                href="/users"
                                onClick={closeMenu}
                                className={linkStyle('/users')}
                            >
                                User Management
                            </Link>
                        )}
                    </div>
                </nav>

                {/* User Information */}
                <div className="border-t border-slate-700 p-5">
                    <p className="break-words font-semibold">
                        {auth?.user?.name || 'User'}
                    </p>

                    <p className="mb-4 text-xs capitalize text-slate-400">
                        {auth?.user?.role || 'Requester'}
                    </p>

                    <button
                        onClick={() =>
                            router.post('/logout', {}, {
                                onFinish: () => {
                                    window.location.assign('/login');
                                },
                            })
                        }
                        className="w-full rounded-lg border border-slate-600 px-4 py-2 text-left text-sm font-medium text-slate-300 hover:bg-red-600 hover:text-white"
                    >
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Header */}
                <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-6 md:px-8 md:py-5">

                    {/* Mobile Hamburger */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        className="rounded-lg border border-gray-200 p-2 text-gray-700 hover:bg-gray-100 md:hidden"
                        aria-label="Open navigation menu"
                        aria-expanded={menuOpen}
                    >
                        ☰
                    </button>

                    <div className="min-w-0">
                        <p className="hidden text-xs font-semibold tracking-wider text-gray-500 sm:block">
                            DOCUMENT RECORDS MANAGEMENT
                        </p>

                        <h2 className="text-lg font-bold text-gray-800 sm:mt-1 sm:text-xl">
                            {title}
                        </h2>
                    </div>
                </header>

                {/* Page Content */}
                <main className="min-w-0 flex-1 p-4 sm:p-6 md:p-8">
                    {children}
                </main>

                {/* Footer */}
                <footer className="border-t bg-white px-4 py-4 text-center text-xs text-gray-500 sm:px-6 sm:text-sm md:px-8">
                    DOCUARCH · Document Archiving System
                </footer>
            </div>
        </div>
    );
}
