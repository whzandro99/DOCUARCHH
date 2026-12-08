
import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';

export default function Login({ flash = {} }) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/login');
    }

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-6">
            <main className="grid w-full max-w-5xl min-h-[570px] grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">

                {/* Welcome Section */}
                <section className="flex flex-col justify-center bg-[#10264a] px-8 py-10 text-white sm:px-12 md:px-12">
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

                {/* Login Form */}
                <section className="flex flex-col justify-center px-8 py-10 sm:px-12 md:px-12">
                    <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Welcome Back
                    </h2>

                    <p className="mb-7 mt-2 text-sm text-slate-500">
                        Sign in to access your DOCUARCH account.
                    </p>

                    {flash.success && (
                        <div className="mb-5 rounded-lg bg-green-100 p-3 text-sm text-green-800">
                            {flash.success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-5">
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                placeholder="Enter your email"
                                autoComplete="username"
                                required
                                className="h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                            />

                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="h-12 w-full rounded-lg border border-slate-300 px-4 pr-16 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500 hover:text-blue-600"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div className="mb-6 flex items-center gap-2">
                            <input
                                id="remember"
                                type="checkbox"
                                checked={data.remember}
                                onChange={e => setData('remember', e.target.checked)}
                                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />

                            <label
                                htmlFor="remember"
                                className="text-sm text-slate-600"
                            >
                                Remember me
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-lg bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {processing ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-7 text-center text-sm text-slate-500">
                        Don't have an account?{' '}
                        <Link
                            href="/register"
                            className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                            Create Account
                        </Link>
                    </div>
                </section>
            </main>
        </div>
    );
}
