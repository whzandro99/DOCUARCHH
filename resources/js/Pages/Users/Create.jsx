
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

    const inputStyle =
        'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100';

    const labelStyle =
        'mb-2 block text-sm font-semibold text-blue-950';

    const errorStyle = 'mt-1 text-sm text-red-600';

    return (
        <AppLayout title="Add New User">
            <div className="mb-6">
                <p className="text-xs font-semibold tracking-wider text-blue-700 sm:text-sm">
                    ACCOUNT ADMINISTRATION
                </p>

                <h1 className="mt-2 text-2xl font-bold text-blue-950 sm:text-3xl">
                    Create New Account
                </h1>

                <p className="mt-2 text-sm text-slate-500 sm:text-base">
                    Register a new user and assign their system role.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
            >
                <div className="mb-6 border-b border-slate-200 pb-4">
                    <h2 className="text-lg font-bold text-blue-950">
                        User Information
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Enter the account details below.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* FULL NAME */}
                    <div className="sm:col-span-2">
                        <label className={labelStyle}>
                            Full Name
                        </label>

                        <input
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className={inputStyle}
                            placeholder="Enter full name"
                            required
                        />

                        {errors.name && (
                            <p className={errorStyle}>{errors.name}</p>
                        )}
                    </div>

                    {/* EMAIL */}
                    <div className="sm:col-span-2">
                        <label className={labelStyle}>
                            Email Address
                        </label>

                        <input
                            type="email"
                            autoComplete="off"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className={inputStyle}
                            placeholder="example@docuarch.test"
                            required
                        />

                        {errors.email && (
                            <p className={errorStyle}>{errors.email}</p>
                        )}
                    </div>

                    {/* ROLE */}
                    <div>
                        <label className={labelStyle}>
                            User Role
                        </label>

                        <select
                            value={data.role}
                            onChange={e => setData('role', e.target.value)}
                            className={inputStyle}
                            required
                        >
                            <option value="admin">Administrator</option>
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
                            placeholder="Enter office (optional)"
                        />

                        {errors.office && (
                            <p className={errorStyle}>{errors.office}</p>
                        )}
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <label className={labelStyle}>
                            Password
                        </label>

                        <input
                            type="password"
                            autoComplete="off"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className={inputStyle}
                            placeholder="Minimum 8 characters"
                            required
                        />

                        {errors.password && (
                            <p className={errorStyle}>{errors.password}</p>
                        )}
                    </div>

                    {/* CONFIRM PASSWORD */}
                    <div>
                        <label className={labelStyle}>
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            className={inputStyle}
                            placeholder="Re-enter password"
                            required
                        />
                    </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
                    <Link
                        href="/users"
                        className="rounded-lg border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-lg bg-blue-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {processing ? 'Creating...' : 'Create Account'}
                    </button>
                </div>
            </form>
        </AppLayout>
    );
}
