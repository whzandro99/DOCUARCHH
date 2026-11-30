import { Link, usePage, router } from '@inertiajs/react';
export default function AppLayout({ children, title = 'DOCUARCH' }) {
    const page = usePage();
const { url, props } = page;

const auth = props?.auth;

    const linkStyle = (path) =>
        `block rounded-lg px-4 py-3 text-sm font-medium ${
            url.startsWith(path)
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800'
        }`;

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="flex w-64 flex-col bg-slate-900 text-white">
                <div className="border-b border-slate-700 p-6">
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
                </div>

                <nav className="flex-1 p-4">
                    <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-slate-400">
                        WORKSPACE
                    </p>

                    <div className="space-y-2">
                        <Link href="/dashboard" className={linkStyle('/dashboard')}>
                            Dashboard
                        </Link>

                        <a href="/documents" className={linkStyle('/documents')}>
    Documents
</a>

                        <Link href="/reports" className={linkStyle('/reports')}>
                            Reports
                        </Link>

                        <Link href="/users" className={linkStyle('/users')}>
                            User Management
                        </Link>
                    </div>
                </nav>

                <div className="border-t border-slate-700 p-5">
    <p className="font-semibold">
        {auth?.user?.name || 'User'}
    </p>
    <p className="mb-4 text-xs text-slate-400">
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
                <header className="border-b border-gray-200 bg-white px-8 py-5">
                    <p className="text-xs font-semibold tracking-wider text-gray-500">
                        DOCUMENT RECORDS MANAGEMENT
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-gray-800">
                        {title}
                    </h2>
                </header>

                <main className="flex-1 p-8">
                    {children}
                </main>

                <footer className="border-t bg-white px-8 py-4 text-sm text-gray-500">
                    DOCUARCH · Document Archiving System
                </footer>
            </div>
        </div>
    );
}
