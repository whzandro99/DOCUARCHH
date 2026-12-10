
import { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

export default function AppLayout({ children, title = 'DOCUARCH' }) {
    const { url, props } = usePage();
    const auth = props?.auth;

    // Normalize role to avoid capitalization or whitespace issues.
    const role = String(auth?.user?.role ?? '').trim().toLowerCase();

    const [menuOpen, setMenuOpen] = useState(false);

    const isAdmin = role === 'admin';
    const isPersonnel = role === 'personnel';
    const isRequester = role === 'requester';
    const canReviewRequests = isAdmin || isPersonnel;

    const closeMenu = () => setMenuOpen(false);

    const linkStyle = (path) =>
        `block rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
            url.startsWith(path)
                ? 'bg-blue-600 text-white shadow-md shadow-blue-950/20'
                : 'text-slate-300 hover:bg-blue-900 hover:text-white'
        }`;

    const handleLogout = () => {
        router.post('/logout', {}, {
            onFinish: () => window.location.assign('/login'),
        });
    };

    return (
        <div className="flex min-h-screen bg-slate-50">

            {/* Mobile Overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-blue-950/60 md:hidden"
                    onClick={closeMenu}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col overflow-y-auto bg-blue-950 text-white shadow-xl transition-transform duration-300 md:sticky md:top-0 md:z-30 md:translate-x-0 ${
                    menuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {/* Logo */}
                <div className="flex items-center justify-between border-b border-blue-900 p-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-xl font-bold shadow-lg">
                            D
                        </div>

                        <div>
                            <h1 className="text-lg font-bold tracking-wide">
                                DOCUARCH
                            </h1>
                            <p className="text-xs text-blue-200">
                                Document Archiving System
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={closeMenu}
                        className="rounded-lg p-2 text-slate-300 transition hover:bg-blue-900 hover:text-white md:hidden"
                        aria-label="Close navigation menu"
                    >
                        ✕
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4">
                    <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-blue-300">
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

                        {/* Requester Links */}
                        {isRequester && (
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

                                <Link
                                    href="/my-download-requests"
                                    onClick={closeMenu}
                                    className={linkStyle('/my-download-requests')}
                                >
                                    My Download Requests
                                </Link>

                                <Link
                                    href="/my-print-requests"
                                    onClick={closeMenu}
                                    className={linkStyle('/my-print-requests')}
                                >
                                    My Print Requests
                                </Link>
                            </>
                        )}

                        {/* Admin and Personnel Links */}
                        {canReviewRequests && (
                            <>
                                <Link
                                    href="/submissions/review"
                                    onClick={closeMenu}
                                    className={linkStyle('/submissions/review')}
                                >
                                    Review Submissions
                                </Link>

                                <Link
                                    href="/download-requests"
                                    onClick={closeMenu}
                                    className={linkStyle('/download-requests')}
                                >
                                    Download Requests
                                </Link>

                                <Link
                                    href="/print-requests"
                                    onClick={closeMenu}
                                    className={linkStyle('/print-requests')}
                                >
                                    Print Requests
                                </Link>

                                <Link
                                    href="/reports"
                                    onClick={closeMenu}
                                    className={linkStyle('/reports')}
                                >
                                    Reports
                                </Link>
                            </>
                        )}

                        {/* Admin Only */}
                        {isAdmin && (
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
                <div className="border-t border-blue-900 p-5">
                    <p className="break-words font-semibold text-white">
                        {auth?.user?.name || 'User'}
                    </p>

                    <p className="mb-4 text-xs capitalize text-blue-200">
                        {role || 'Unknown Role'}
                    </p>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full rounded-lg border border-blue-800 px-4 py-2 text-left text-sm font-medium text-blue-100 transition hover:border-red-500 hover:bg-red-600 hover:text-white"
                    >
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Header */}
                <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-6 md:px-8 md:py-5">

                    <button
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        className="rounded-lg border border-slate-200 p-2 text-blue-950 transition hover:bg-blue-50 md:hidden"
                        aria-label="Open navigation menu"
                        aria-expanded={menuOpen}
                    >
                        ☰
                    </button>

                    <div className="min-w-0">
                        <p className="hidden text-xs font-semibold tracking-wider text-blue-600 sm:block">
                            DOCUMENT ARCHIVING SYSTEM
                        </p>

                        <h2 className="mt-1 text-lg font-bold text-blue-950 sm:text-xl">
                            {title}
                        </h2>
                    </div>
                </header>

                {/* Page Content */}
                <main className="min-w-0 flex-1 bg-slate-50 p-4 sm:p-6 md:p-8">
                    {children}
                </main>

                {/* Footer */}
                <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center text-xs text-slate-500 sm:px-6 sm:text-sm md:px-8">
                    DOCUARCH <span className="mx-1 text-blue-600">·</span>
                    Document Archiving System
                </footer>
            </div>
        </div>
    );
}
