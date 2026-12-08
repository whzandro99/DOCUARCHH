
import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/register');
    }

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-6">
            <main className="grid w-full max-w-5xl min-h-[650px] grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">

                {/* Branding panel */}
                <section className="flex flex-col justify-center bg-[#10264a] px-8 py-10 text-white sm:px-12">
                    <div className="mb-7 grid h-14 w-14 place-items-center rounded-xl bg-blue-600 text-3xl font-bold">
                        D
                    </div>

                    <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
                        DOCUARCH
                    </h1>

                    <p className="mb-3 text-lg font-medium">
                        Document Archiving System
                    </p>

                    <p className="max-w-md leading-8 text-slate-300">
                        A centralized platform for organizing, preserving,
                        and accessing institutional documents securely.
                    </p>
                </section>

                {/* Registration form */}
                <section className="flex flex-col justify-center px-8 py-10 sm:px-12">
                    <span className="mb-2 text-xs font-bold tracking-widest text-blue-600">
                        NEW USER REGISTRATION
                    </span>

                    <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Create your account
                    </h2>

                    <p className="mb-7 mt-2 text-sm text-slate-500">
                        Register to access the DOCUARCH document archive.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Full name */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Full name
                            </label>

                            <input
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                placeholder="Enter your full name"
                                autoComplete="name"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Email address
                            </label>

                            <input
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                placeholder="name@office.com"
                                autoComplete="email"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                    placeholder="At least 8 characters"
                                    autoComplete="new-password"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-20 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-600"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                            )}
                        </div>

                        {/* Confirm password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Confirm password
                            </label>

                            <div className="relative">
                                <input
                                    type={showConfirmation ? 'text' : 'password'}
                                    value={data.password_confirmation}
                                    onChange={e => setData('password_confirmation', e.target.value)}
                                    placeholder="Re-enter your password"
                                    autoComplete="new-password"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-20 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmation(!showConfirmation)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-600"
                                >
                                    {showConfirmation ? 'Hide' : 'Show'}
                                </button>
                            </div>

                            {errors.password_confirmation && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>

                        {/* Account role */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Account role
                            </label>

                            <select
                                value={data.role}
                                onChange={e => setData('role', e.target.value)}
                                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            >
                                <option value="">Select your role</option>
                                <option value="requester">Requester</option>
                                <option value="personnel">Personnel</option>
                            </select>

                            {errors.role && (
                                <p className="mt-1 text-sm text-red-600">{errors.role}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {processing ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-slate-500">
                        Already have an account?{' '}
                        <Link href="/login" className="font-semibold text-blue-600 hover:text-blue-700">
                            Sign in
                        </Link>
                    </p>
                </section>
            </main>
        </div>
    );
}
