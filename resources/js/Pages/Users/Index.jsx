import { Link, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Index({ users }) {
    const userList = users.data || [];

    const roleStyle = {
        admin: 'bg-purple-100 text-purple-700',
        personnel: 'bg-blue-100 text-blue-700',
        requester: 'bg-teal-100 text-teal-700',
    };

    function deleteUser(user) {
        if (window.confirm(`Delete the account for ${user.name}?`)) {
            router.delete(`/users/${user.id}`);
        }
    }

    return (
        <AppLayout title="User Management">
            {/* PAGE HEADING */}
            <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-xs font-semibold tracking-wider text-blue-600 sm:text-sm">
                        ACCOUNT ADMINISTRATION
                    </p>

                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        User Management
                    </h1>

                    <p className="mt-2 text-sm text-gray-500 sm:text-base">
                        Manage system accounts, roles, and office information.
                    </p>
                </div>

                <Link
                    href="/users/create"
                    className="flex min-h-12 w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-700 sm:w-auto"
                >
                    + Add New User
                </Link>
            </div>

            {/* SUMMARY CARDS */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                <StatCard
                    label="Total Accounts"
                    value={users.total}
                />

                <StatCard
                    label="Administrators"
                    value={userList.filter(user => user.role === 'admin').length}
                />

                <StatCard
                    label="Personnel and Requesters"
                    value={userList.filter(user => user.role !== 'admin').length}
                />
            </div>

            {/* REGISTERED ACCOUNTS */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="flex flex-col items-start justify-between gap-3 border-b p-4 sm:flex-row sm:items-center sm:p-6">
                    <div>
                        <h2 className="text-lg font-bold text-gray-800">
                            Registered Accounts
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            {users.total} registered user accounts
                        </p>
                    </div>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        System Users
                    </span>
                </div>

                {/* DESKTOP TABLE */}
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-xs text-gray-500">
                            <tr>
                                <th className="p-4">USER</th>
                                <th className="p-4">EMAIL ADDRESS</th>
                                <th className="p-4">ROLE</th>
                                <th className="p-4">OFFICE</th>
                                <th className="p-4 text-right">ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>
                            {userList.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="p-10 text-center text-gray-500">
                                        No user accounts found.
                                    </td>
                                </tr>
                            ) : (
                                userList.map(user => (
                                    <tr key={user.id} className="border-t hover:bg-gray-50">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                                    {user.name?.charAt(0).toUpperCase()}
                                                </div>

                                                <span className="font-semibold text-gray-800">
                                                    {user.name}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="break-all p-4 text-gray-600">
                                            {user.email}
                                        </td>

                                        <td className="p-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${roleStyle[user.role] || 'bg-gray-100 text-gray-600'}`}>
                                                {user.role}
                                            </span>
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {user.office || '—'}
                                        </td>

                                        <td className="p-4 text-right">
                                            <Link
                                                href={`/users/${user.id}/edit`}
                                                className="font-semibold text-blue-600 hover:underline"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                type="button"
                                                onClick={() => deleteUser(user)}
                                                className="ml-4 font-semibold text-red-600 hover:underline"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* MOBILE ACCOUNT CARDS */}
                <div className="space-y-3 p-4 md:hidden">
                    {userList.length === 0 ? (
                        <p className="py-8 text-center text-sm text-gray-500">
                            No user accounts found.
                        </p>
                    ) : (
                        userList.map(user => (
                            <div
                                key={user.id}
                                className="rounded-xl border border-gray-200 bg-white p-4"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                        {user.name?.charAt(0).toUpperCase()}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="break-words font-semibold text-gray-800">
                                            {user.name}
                                        </h3>

                                        <p className="mt-1 break-all text-sm text-gray-500">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 space-y-3 border-t border-gray-100 pt-3 text-sm">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-gray-500">
                                            Role
                                        </span>

                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${roleStyle[user.role] || 'bg-gray-100 text-gray-600'}`}>
                                            {user.role}
                                        </span>
                                    </div>

                                    <div className="flex items-start justify-between gap-3">
                                        <span className="text-gray-500">
                                            Office
                                        </span>

                                        <span className="break-words text-right text-gray-700">
                                            {user.office || '—'}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                                    <Link
                                        href={`/users/${user.id}/edit`}
                                        className="flex min-h-11 items-center justify-center rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                                    >
                                        Edit
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() => deleteUser(user)}
                                        className="min-h-11 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* PAGINATION */}
                <div className="flex flex-col items-start justify-between gap-3 border-t p-4 text-sm sm:flex-row sm:items-center">
                    <p className="text-gray-500">
                        Showing {users.from || 0} to {users.to || 0} of {users.total} accounts
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {users.links.map((link, index) => (
                            <button
                                key={index}
                                disabled={!link.url}
                                onClick={() => router.visit(link.url)}
                                className={`rounded-lg border px-3 py-2 ${
                                    link.active
                                        ? 'border-blue-600 bg-blue-600 text-white'
                                        : 'border-gray-300 text-gray-700'
                                } ${!link.url ? 'cursor-not-allowed opacity-40' : 'hover:bg-gray-100'}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}

function StatCard({ label, value }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                {value}
            </p>
        </div>
    );
}
