
import { router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';

export default function Index({ documents, summary, filters }) {
    const [type, setType] = useState(filters.type || '');
    const [from, setFrom] = useState(filters.from || '');
    const [to, setTo] = useState(filters.to || '');

    function applyFilters(e) {
        e.preventDefault();

        router.get('/reports', {
            type,
            from,
            to,
        }, {
            preserveState: true,
            replace: true,
        });
    }

    function clearFilters() {
        setType('');
        setFrom('');
        setTo('');
        router.get('/reports');
    }

    function formatDate(value) {
        if (!value) return '—';

        const date = new Date(`${value.split('T')[0]}T00:00:00`);

        return date.toLocaleDateString('en-PH', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'Asia/Manila',
        });
    }

    return (
        <AppLayout title="Reports">
            {/* PAGE HEADING */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
                    Reports and Summaries
                </h1>

                <p className="mt-1 text-sm text-slate-600 sm:text-base">
                    View and summarize archived documents.
                </p>
            </div>

            {/* SUMMARY CARDS */}
            <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-5 lg:grid-cols-4">
                <SummaryCard title="Total Documents" value={summary.total} />
                <SummaryCard title="Letters" value={summary.letter} />
                <SummaryCard title="Clearance Forms" value={summary.clearance} />
                <SummaryCard title="Reports" value={summary.report} />
            </div>

            {/* FILTERS */}
            <section className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <h2 className="mb-4 text-lg font-bold text-blue-950">
                    Filter Report
                </h2>

                <form onSubmit={applyFilters}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-blue-950">
                                Document Type
                            </label>

                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            >
                                <option value="">All Types</option>
                                <option value="letter">Letter</option>
                                <option value="clearance">Clearance</option>
                                <option value="report">Report</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-blue-950">
                                From Date
                            </label>

                            <input
                                type="date"
                                value={from}
                                onChange={(e) => setFrom(e.target.value)}
                                className="min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-blue-950">
                                To Date
                            </label>

                            <input
                                type="date"
                                value={to}
                                onChange={(e) => setTo(e.target.value)}
                                className="min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div className="flex items-end gap-2">
                            <button
                                type="submit"
                                className="min-h-11 flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Apply
                            </button>

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="min-h-11 flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-blue-950 transition hover:bg-blue-50"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </form>
            </section>

            {/* ARCHIVED DOCUMENT RECORDS */}
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 p-4 sm:p-6">
                    <h2 className="text-lg font-bold text-blue-950 sm:text-xl">
                        Archived Document Records
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        {documents.total} matching records
                    </p>
                </div>

                {/* DESKTOP TABLE */}
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-blue-50 text-blue-950">
                            <tr>
                                <th className="p-4 font-semibold">DOCUMENT NUMBER</th>
                                <th className="p-4 font-semibold">TITLE</th>
                                <th className="p-4 font-semibold">TYPE</th>
                                <th className="p-4 font-semibold">SENDER</th>
                                <th className="p-4 font-semibold">DOCUMENT DATE</th>
                                <th className="p-4 font-semibold">ACTION</th>
                            </tr>
                        </thead>

                        <tbody>
                            {documents.data.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-slate-500">
                                        No archived documents found.
                                    </td>
                                </tr>
                            ) : (
                                documents.data.map((document) => (
                                    <tr
                                        key={document.id}
                                        className="border-t border-slate-100 transition hover:bg-blue-50/50"
                                    >
                                        <td className="p-4 font-medium text-blue-950">
                                            {document.document_number}
                                        </td>

                                        <td className="p-4 text-slate-700">
                                            {document.title}
                                        </td>

                                        <td className="p-4 capitalize text-slate-600">
                                            {document.document_type}
                                        </td>

                                        <td className="p-4 text-slate-700">
                                            {document.sender}
                                        </td>

                                        <td className="p-4 text-slate-600">
                                            {formatDate(document.document_date)}
                                        </td>

                                        <td className="p-4">
                                            <a
                                                href={`/documents/${document.id}`}
                                                className="font-semibold text-blue-600 transition hover:text-blue-800 hover:underline"
                                            >
                                                View
                                            </a>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* MOBILE DOCUMENT CARDS */}
                <div className="space-y-3 p-4 md:hidden">
                    {documents.data.length === 0 ? (
                        <p className="py-8 text-center text-sm text-slate-500">
                            No archived documents found.
                        </p>
                    ) : (
                        documents.data.map((document) => (
                            <div
                                key={document.id}
                                className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200"
                            >
                                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                                        {document.document_type}
                                    </span>

                                    <span className="break-all text-xs text-slate-500">
                                        {document.document_number}
                                    </span>
                                </div>

                                <h3 className="break-words text-base font-semibold text-blue-950">
                                    {document.title}
                                </h3>

                                <div className="mt-3 space-y-2 text-sm">
                                    <p className="break-words text-slate-600">
                                        <span className="font-semibold text-blue-950">
                                            Sender:
                                        </span>{' '}
                                        {document.sender}
                                    </p>

                                    <p className="text-slate-600">
                                        <span className="font-semibold text-blue-950">
                                            Document date:
                                        </span>{' '}
                                        {formatDate(document.document_date)}
                                    </p>
                                </div>

                                <a
                                    href={`/documents/${document.id}`}
                                    className="mt-4 flex min-h-11 w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    View Document
                                </a>
                            </div>
                        ))
                    )}
                </div>

                {/* PAGINATION */}
                <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-200 p-4 text-sm sm:flex-row sm:items-center">
                    <p className="text-slate-500">
                        Showing {documents.from || 0} to {documents.to || 0} of {documents.total} records
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {documents.links.map((link, index) => (
                            <button
                                key={index}
                                disabled={!link.url}
                                onClick={() => router.visit(link.url)}
                                className={`rounded-lg border px-3 py-2 transition ${
                                    link.active
                                        ? 'border-blue-600 bg-blue-600 text-white'
                                        : 'border-slate-300 text-blue-950 hover:bg-blue-50'
                                } ${!link.url ? 'cursor-not-allowed opacity-40' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}

function SummaryCard({ title, value }) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md sm:p-6">
            <p className="text-xs font-medium text-slate-500 sm:text-sm">
                {title}
            </p>

            <p className="mt-2 text-2xl font-bold text-blue-950 sm:text-3xl">
                {value}
            </p>

            <div className="mt-3 h-1 w-10 rounded-full bg-blue-600" />
        </div>
    );
}
