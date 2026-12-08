
import { useState } from 'react';
import { Link } from '@inertiajs/react';

const features = [
    {
        number: '01',
        title: 'Document Archiving',
        description:
            'Organize and securely store official letters, clearance forms, and reports in one organized digital archive.',
        icon: '▤',
    },
    {
        number: '02',
        title: 'Easy Search and Retrieval',
        description:
            'Find archived documents quickly using document numbers, titles, document types, and search filters.',
        icon: '⌕',
    },
    {
        number: '03',
        title: 'Secure File Storage',
        description:
            'Keep document attachments protected through controlled access and secure file handling.',
        icon: '▣',
    },
    {
        number: '04',
        title: 'Role-Based Access',
        description:
            'Manage system access through administrator, personnel, and requester roles.',
        icon: '♙',
    },
];

const documentTypes = [
    { label: 'Letters', code: 'LTR' },
    { label: 'Clearance Forms', code: 'CLR' },
    { label: 'Reports', code: 'RPT' },
    { label: 'Storage', code: 'DOC' },
];

export default function Landing() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="min-h-screen overflow-x-hidden bg-white text-slate-900">

            {/* NAVIGATION */}
            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                    {/* LOGO */}
                    <a
                        href="/"
                        onClick={closeMenu}
                        className="flex shrink-0 items-center gap-3"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-950 text-2xl font-black text-white shadow-sm">
                            D
                        </div>

                        <div>
                            <h1 className="text-xl font-extrabold tracking-wide text-blue-950">
                                DOCUARCH
                            </h1>

                            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                                Document Archiving System
                            </p>
                        </div>
                    </a>

                    {/* DESKTOP NAVIGATION */}
                    <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
                        <a href="#home" className="transition hover:text-blue-900">
                            Home
                        </a>

                        <a href="#features" className="transition hover:text-blue-900">
                            Features
                        </a>

                        <a href="#about" className="transition hover:text-blue-900">
                            About
                        </a>
                    </div>

                    {/* DESKTOP ACTIONS */}
                    <div className="hidden items-center gap-3 md:flex">
                        <Link
                            href="/login"
                            className="rounded-lg px-4 py-2 text-sm font-bold text-blue-950 transition hover:bg-slate-100"
                        >
                            Login
                        </Link>

                        <Link
                            href="/register"
                            className="rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-900"
                        >
                            Get Started
                        </Link>
                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(previous => !previous)}
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-2xl text-blue-950 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-700 md:hidden"
                    >
                        {menuOpen ? '×' : '☰'}
                    </button>
                </nav>

                {/* MOBILE NAVIGATION */}
                <div
                    id="mobile-navigation"
                    className={`overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 md:hidden ${
                        menuOpen
                            ? 'max-h-96 opacity-100'
                            : 'max-h-0 border-t-transparent opacity-0'
                    }`}
                    aria-hidden={!menuOpen}
                >
                    <div className="flex flex-col gap-2 px-5 py-5 text-sm font-semibold text-slate-700">

                        <a
                            href="#home"
                            onClick={closeMenu}
                            tabIndex={menuOpen ? 0 : -1}
                            className="rounded-lg px-4 py-3 transition hover:bg-slate-100 hover:text-blue-900"
                        >
                            Home
                        </a>

                        <a
                            href="#features"
                            onClick={closeMenu}
                            tabIndex={menuOpen ? 0 : -1}
                            className="rounded-lg px-4 py-3 transition hover:bg-slate-100 hover:text-blue-900"
                        >
                            Features
                        </a>

                        <a
                            href="#about"
                            onClick={closeMenu}
                            tabIndex={menuOpen ? 0 : -1}
                            className="rounded-lg px-4 py-3 transition hover:bg-slate-100 hover:text-blue-900"
                        >
                            About
                        </a>

                        <div className="my-2 border-t border-slate-200" />

                        <Link
                            href="/login"
                            onClick={closeMenu}
                            tabIndex={menuOpen ? 0 : -1}
                            className="rounded-lg border border-blue-950 px-4 py-3 text-center font-bold text-blue-950 transition hover:bg-slate-100"
                        >
                            Login
                        </Link>

                        <Link
                            href="/register"
                            onClick={closeMenu}
                            tabIndex={menuOpen ? 0 : -1}
                            className="rounded-lg bg-blue-950 px-4 py-3 text-center font-bold text-white transition hover:bg-blue-900"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>

            <main>

                {/* HERO SECTION */}
                <section
                    id="home"
                    className="relative scroll-mt-20 overflow-hidden bg-blue-950"
                >
                    {/* BACKGROUND EFFECTS */}
                    <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-700/30 blur-3xl" />

                    <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

                    <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-28">

                        {/* LEFT: HERO CONTENT */}
                        <div className="hero-animate">
                            <p className="mb-6 inline-flex rounded-full border border-blue-300/30 bg-blue-900/60 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-200">
                                Organized. Accessible. Secure.
                            </p>

                            <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                                A Smarter Way to

                                <span className="block text-blue-300">
                                    Archive Documents.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
                                DOCUARCH is a digital document archiving
                                system designed to organize, store, and
                                retrieve institutional documents efficiently
                                and securely.
                            </p>

                            {/* HERO BUTTONS */}
                            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                                <Link
                                    href="/login"
                                    className="rounded-xl bg-white px-7 py-3.5 text-center text-sm font-extrabold text-blue-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-100"
                                >
                                    Access System →
                                </Link>

                                <a
                                    href="#features"
                                    className="rounded-xl border border-white/30 px-7 py-3.5 text-center text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10"
                                >
                                    Explore Features
                                </a>
                            </div>

                            <p className="mt-8 text-xs font-medium text-blue-200/70">
                                A secure solution for institutional document archiving.
                            </p>
                        </div>

                        {/* RIGHT: DOCUARCH ILLUSTRATION */}
                        <div className="hero-preview mx-auto w-full max-w-md">

                            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-sm sm:p-6">

                                {/* ILLUSTRATION HEADER */}
                                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-5">

                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg font-black text-blue-950">
                                            D
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-extrabold text-white">
                                                DOCUARCH
                                            </h3>

                                            <p className="text-[10px] text-blue-200">
                                                Archive Overview
                                            </p>
                                        </div>
                                    </div>

                                    <span className="shrink-0 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                                        Organized
                                    </span>
                                </div>

                                {/* DOCUMENT TYPE CARDS */}
                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    {documentTypes.map(item => (
                                        <div
                                            key={item.code}
                                            className="rounded-xl border border-white/10 bg-white/10 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/15"
                                        >
                                            <p className="text-[10px] font-medium text-blue-200">
                                                {item.label}
                                            </p>

                                            <p className="mt-3 text-2xl font-black tracking-wide text-white">
                                                {item.code}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {/* CENTRALIZED ARCHIVING PANEL REMOVED */}

                            </div>

                            <p className="mt-4 text-center text-xs font-medium text-blue-200/70">
                                Illustration of the DOCUARCH system
                            </p>
                        </div>
                    </div>
                </section>

                {/* FEATURES SECTION */}
                <section
                    id="features"
                    className="scroll-mt-20 bg-slate-50 px-6 py-20 sm:py-24 lg:px-8"
                >
                    <div className="mx-auto max-w-7xl">

                        <div className="mx-auto max-w-2xl text-center">
                            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-800">
                                System Features
                            </p>

                            <h2 className="mt-4 text-3xl font-black tracking-tight text-blue-950 sm:text-4xl">
                                Everything in One Archiving System
                            </h2>

                            <p className="mt-5 leading-7 text-slate-600">
                                Designed to make institutional document
                                storage and retrieval more organized and manageable.
                            </p>
                        </div>

                        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {features.map(feature => (
                                <article
                                    key={feature.number}
                                    className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl font-bold text-blue-950 transition group-hover:bg-blue-950 group-hover:text-white">
                                        {feature.icon}
                                    </div>

                                    <span className="mt-6 block text-xs font-black tracking-widest text-blue-700">
                                        {feature.number}
                                    </span>

                                    <h3 className="mt-2 text-lg font-extrabold text-blue-950">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-slate-600">
                                        {feature.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ABOUT SECTION */}
                <section
                    id="about"
                    className="scroll-mt-20 px-6 py-20 sm:py-24 lg:px-8"
                >
                    <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-800">
                                About DOCUARCH
                            </p>

                            <h2 className="mt-4 text-3xl font-black leading-tight text-blue-950 sm:text-4xl">
                                Bringing Documents Into One Organized Space.
                            </h2>
                        </div>

                        <div>
                            <p className="leading-8 text-slate-600">
                                DOCUARCH is developed to provide a digital
                                archive for institutional documents. It
                                supports the storage and retrieval of letters,
                                clearance forms, and reports while providing
                                controlled access for different user roles.
                            </p>

                            <p className="mt-5 leading-8 text-slate-600">
                                Its goal is to help reduce dependence on
                                disorganized physical records and make
                                archived information easier to access when needed.
                            </p>
                        </div>
                    </div>
                </section>

                {/* CALL TO ACTION */}
                <section className="relative overflow-hidden bg-blue-950 px-6 py-20 text-center sm:py-24">
                    <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-700/20 blur-3xl" />

                    <div className="relative mx-auto max-w-3xl">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                            Get Started
                        </p>

                        <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                            Keep Your Documents Organized.
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100/80">
                            Access DOCUARCH and experience a more organized
                            approach to institutional document archiving.
                        </p>

                        <Link
                            href="/login"
                            className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 text-sm font-extrabold text-blue-950 transition duration-300 hover:-translate-y-1 hover:bg-blue-100"
                        >
                            Enter DOCUARCH →
                        </Link>
                    </div>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="bg-slate-950 px-6 py-10 text-center text-sm text-slate-400">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl font-black text-blue-950">
                        D
                    </div>

                    <p className="mt-4 font-extrabold tracking-widest text-white">
                        DOCUARCH
                    </p>

                    <p className="mt-2">
                        Document Archiving System
                    </p>

                    <div className="my-6 border-t border-white/10" />

                    <p className="text-xs">
                        © {new Date().getFullYear()} DOCUARCH. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
