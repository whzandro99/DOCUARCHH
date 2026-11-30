
import { Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Edit({ user }) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        role: user.role || 'requester',
        office: user.office || '',
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        put(`/users/${user.id}`);
    }

    return (
        <AppLayout title="Edit User">
            <div className="mb-8">
                <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600">
                    ACCOUNT ADMINISTRATION
                </p>
                <h1 className="text-3xl font-bold text-gray-900">
                    Edit User Account
                </h1>
                <p className="mt-2 text-gray-500">
                    Update account information, role, and office details.
                </p>
            </div>

            <div className="max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3"
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3"
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Role
                        </label>
                        <select
                            value={data.role}
                            onChange={e => setData('role', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3"
                        >
                            <option value="admin">Admin</option>
                            <option value="personnel">Personnel</option>
                            <option value="requester">Requester</option>
                        </select>
                        {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Office
                        </label>
                        <input
                            type="text"
                            value={data.office}
                            onChange={e => setData('office', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3"
                        />
                        {errors.office && <p className="mt-1 text-sm text-red-600">{errors.office}</p>}
                    </div>

                    <div className="border-t pt-5">
                        <h2 className="font-bold text-gray-800">
                            Change Password
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Leave these fields blank if you do not want to change the password.
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            New Password
                        </label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3"
                        />
                        {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Confirm New Password
                        </label>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3"
                        />
                    </div>

                    <div className="flex flex-wrap justify-end gap-3 border-t pt-5">
                        <Link
                            href="/users"
                            className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
