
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

    const inputStyle =
        'w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100';

    const labelStyle =
        'mb-2 block text-sm font-semibold text-blue-950';

    const errorStyle = 'mt-1 text-sm text-red-600';

    return (
        <AppLayout title="Edit User">
            <div className="mb-6">
                <p className="mb-2 text-xs font-semibold tracking-wider text-blue-700 sm:text-sm">
                    ACCOUNT ADMINISTRATION
                </p>

                <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
                    Edit User Account
                </h1>

                <p className="mt-2 text-sm text-slate-500 sm:text-base">
                    Update account information, role, and office details.
                </p>
            </div>

            <div className="max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* FULL NAME */}
                    <div>
                        <label className={labelStyle}>
                            Full Name
                        </label>

                        <input
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className={inputStyle}
                        />

                        {errors.name && (
                            <p className={errorStyle}>{errors.name}</p>
                        )}
                    </div>

                    {/* EMAIL ADDRESS */}
                    <div>
                        <label className={labelStyle}>
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className={inputStyle}
                        />

                        {errors.email && (
                            <p className={errorStyle}>{errors.email}</p>
                        )}
                    </div>

                    {/* ROLE */}
                    <div>
                        <label className={labelStyle}>
                            Role
                        </label>

                        <select
                            value={data.role}
                            onChange={e => setData('role', e.target.value)}
                            className={inputStyle}
                        >
                            <option value="admin">Admin</option>
                            <option value="personnel">Personnel</option>
                            <option value="requester">Requester</option>
                        </select>

                        {errors.role && (
                            <p className={errorStyle}>{errors.role}</p>
                        )}
                    </div>

                    {/* OFFICE */}
                    <div>
                        <label className={labelStyle}>
                            Office
                        </label>

                        <input
                            type="text"
                            value={data.office}
                            onChange={e => setData('office', e.target.value)}
                            className={inputStyle}
                        />

                        {errors.office && (
                            <p className={errorStyle}>{errors.office}</p>
                        )}
                    </div>

                    {/* PASSWORD SECTION */}
                    <div className="border-t border-slate-200 pt-5">
                        <h2 className="font-bold text-blue-950">
                            Change Password
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Leave these fields blank if you do not want to change the password.
                        </p>
                    </div>

                    <div>
                        <label className={labelStyle}>
                            New Password
                        </label>

                        <input
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className={inputStyle}
                        />

                        {errors.password && (
                            <p className={errorStyle}>{errors.password}</p>
                        )}
                    </div>

                    <div>
                        <label className={labelStyle}>
                            Confirm New Password
                        </label>

                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            className={inputStyle}
                        />
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
                        <Link
                            href="/users"
                            className="rounded-lg border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
