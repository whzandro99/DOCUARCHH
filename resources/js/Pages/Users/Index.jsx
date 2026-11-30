
import { Link, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Index({ users }) {
    const userList = users.data || [];

    const roleStyle = {
        admin: 'bg-purple-100 text-purple-700',
        personnel: 'bg-blue-100 text-blue-700',
        requester: 'bg-teal-100 text-teal-700',
    };

    return (
        <AppLayout title="User Management">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600">
                        ACCOUNT ADMINISTRATION
                    </p>
                    <h1 className="text-3xl font-bold text-gray-900">
                        User Management
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Manage system accounts, roles, and office information.
                    </p>
                </div>

                <Link
                    href="/users/create"
                    className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                >
                    + Add New User
                </Link>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard label="Total Accounts" value={users.total} />
                <StatCard
                    label="Administrators"
                    value={userList.filter(user => user.role === 'admin').length}
                />
                <StatCard
                    label="Personnel and Requesters"
                    value={userList.filter(user => user.role !== 'admin').length}
                />
            </div>

            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b p-6">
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

                <div className="overflow-x-auto">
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
                                        <td className="p-4 text-gray-600">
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
                                                onClick={() => {
                                                    if (window.confirm(`Delete the account for ${user.name}?`)) {
                                                        router.delete(`/users/${user.id}`);
                                                    }
                                                }}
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

                <div className="flex flex-wrap items-center justify-between gap-3 border-t p-4 text-sm">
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
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
        </div>
    );
}
