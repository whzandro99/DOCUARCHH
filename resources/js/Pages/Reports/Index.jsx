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
                <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                    Reports and Summaries
                </h1>

                <p className="mt-1 text-sm text-gray-600 sm:text-base">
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
            <section className="mb-6 rounded-xl bg-white p-4 shadow-sm sm:p-6">
                <h2 className="mb-4 text-lg font-semibold text-gray-800">
                    Filter Report
                </h2>

                <form onSubmit={applyFilters}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Document Type
                            </label>

                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="min-h-11 w-full rounded-lg border border-gray-300 px-3 py-2 text-base"
                            >
                                <option value="">All Types</option>
                                <option value="letter">Letter</option>
                                <option value="clearance">Clearance</option>
                                <option value="report">Report</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                From Date
                            </label>

                            <input
                                type="date"
                                value={from}
                                onChange={(e) => setFrom(e.target.value)}
                                className="min-h-11 w-full rounded-lg border border-gray-300 px-3 py-2 text-base"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                To Date
                            </label>

                            <input
                                type="date"
                                value={to}
                                onChange={(e) => setTo(e.target.value)}
                                className="min-h-11 w-full rounded-lg border border-gray-300 px-3 py-2 text-base"
                            />
                        </div>

                        <div className="flex items-end gap-2">
                            <button
                                type="submit"
                                className="min-h-11 flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                Apply
                            </button>

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="min-h-11 flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </form>
            </section>

            {/* ARCHIVED DOCUMENT RECORDS */}
            <section className="overflow-hidden rounded-xl bg-white shadow-sm">
                <div className="border-b p-4 sm:p-6">
                    <h2 className="text-lg font-semibold text-gray-800 sm:text-xl">
                        Archived Document Records
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        {documents.total} matching records
                    </p>
                </div>

                {/* DESKTOP TABLE */}
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="p-4">DOCUMENT NUMBER</th>
                                <th className="p-4">TITLE</th>
                                <th className="p-4">TYPE</th>
                                <th className="p-4">SENDER</th>
                                <th className="p-4">DOCUMENT DATE</th>
                                <th className="p-4">ACTION</th>
                            </tr>
                        </thead>

                        <tbody>
                            {documents.data.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-gray-500">
                                        No archived documents found.
                                    </td>
                                </tr>
                            ) : (
                                documents.data.map((document) => (
                                    <tr key={document.id} className="border-t">
                                        <td className="p-4 font-medium text-gray-800">
                                            {document.document_number}
                                        </td>

                                        <td className="p-4">{document.title}</td>

                                        <td className="p-4 capitalize">
                                            {document.document_type}
                                        </td>

                                        <td className="p-4">{document.sender}</td>

                                        <td className="p-4">
                                            {formatDate(document.document_date)}
                                        </td>

                                        <td className="p-4">
                                            <a
                                                href={`/documents/${document.id}`}
                                                className="font-semibold text-blue-600 hover:underline"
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
                        <p className="py-8 text-center text-sm text-gray-500">
                            No archived documents found.
                        </p>
                    ) : (
                        documents.data.map((document) => (
                            <div
                                key={document.id}
                                className="rounded-xl border border-gray-200 bg-white p-4"
                            >
                                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                                        {document.document_type}
                                    </span>

                                    <span className="break-all text-xs text-gray-500">
                                        {document.document_number}
                                    </span>
                                </div>

                                <h3 className="break-words text-base font-semibold text-gray-800">
                                    {document.title}
                                </h3>

                                <div className="mt-3 space-y-2 text-sm">
                                    <p className="break-words text-gray-600">
                                        <span className="font-medium text-gray-700">
                                            Sender:
                                        </span>{' '}
                                        {document.sender}
                                    </p>

                                    <p className="text-gray-600">
                                        <span className="font-medium text-gray-700">
                                            Document date:
                                        </span>{' '}
                                        {formatDate(document.document_date)}
                                    </p>
                                </div>

                                <a
                                    href={`/documents/${document.id}`}
                                    className="mt-4 flex min-h-11 w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                                >
                                    View Document
                                </a>
                            </div>
                        ))
                    )}
                </div>

                {/* PAGINATION */}
                <div className="flex flex-col items-start justify-between gap-3 border-t p-4 text-sm sm:flex-row sm:items-center">
                    <p className="text-gray-500">
                        Showing {documents.from || 0} to {documents.to || 0} of {documents.total} records
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {documents.links.map((link, index) => (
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

function SummaryCard({ title, value }) {
    return (
        <div className="rounded-xl bg-white p-4 shadow-sm sm:p-6">
            <p className="text-xs text-gray-500 sm:text-sm">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                {value}
            </p>
        </div>
    );
}
