
import { Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        role: 'personnel',
        office: '',
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/users');
    }

    return (
        <AppLayout title="Add New User">
            <div className="mb-8">
                <p className="text-sm font-semibold tracking-wider text-blue-600">
                    ACCOUNT ADMINISTRATION
                </p>
                <h1 className="mt-2 text-3xl font-bold text-gray-900">
                    Create New Account
                </h1>
                <p className="mt-2 text-gray-500">
                    Register a new user and assign their system role.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="max-w-3xl rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
            >
                <div className="mb-6 border-b pb-4">
                    <h2 className="text-lg font-bold text-gray-800">
                        User Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Enter the account details below.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            placeholder="Enter full name"
                            required
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                    </div>

                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Email Address
                        </label>
                        <input
                            type="email"
                            autoComplete="off"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            placeholder="example@docuarch.test"
                            required
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            User Role
                        </label>
                        <select
                            value={data.role}
                            onChange={e => setData('role', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
                            required
                        >
                            <option value="admin">Administrator</option>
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
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            placeholder="Enter office (optional)"
                        />
                        {errors.office && <p className="mt-1 text-sm text-red-600">{errors.office}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Password
                        </label>
                        <input
                            type="password"
                            autoComplete="off"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            placeholder="Minimum 8 characters"
                            required
                        />
                        {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            placeholder="Re-enter password"
                            required
                        />
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-end gap-3 border-t pt-6">
                    <Link
                        href="/users"
                        className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {processing ? 'Creating...' : 'Create Account'}
                    </button>
                </div>
            </form>
        </AppLayout>
    );
}
