
import { Link, router } from '@inertiajs/react';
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

        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    }

    return (
        <AppLayout title="Reports">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Reports and Summaries
                    </h1>
                    <p className="mt-1 text-gray-600">
                        View and summarize archived documents.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => window.print()}
                    className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    Print Report
                </button>
            </div>

            {/* Summary Cards */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <SummaryCard title="Total Documents" value={summary.total} />
                <SummaryCard title="Letters" value={summary.letter} />
                <SummaryCard title="Clearance Forms" value={summary.clearance} />
                <SummaryCard title="Reports" value={summary.report} />
            </div>

            {/* Filters */}
            <section className="mb-6 rounded-xl bg-white p-6 shadow-sm print:hidden">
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
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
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
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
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
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />
                        </div>

                        <div className="flex items-end gap-2">
                            <button
                                type="submit"
                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                Apply
                            </button>

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </form>
            </section>

            {/* Documents Table */}
            <section className="overflow-hidden rounded-xl bg-white shadow-sm">
                <div className="border-b p-6">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Archived Document Records
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        {documents.total} matching records
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="p-4">DOCUMENT NUMBER</th>
                                <th className="p-4">TITLE</th>
                                <th className="p-4">TYPE</th>
                                <th className="p-4">SENDER</th>
                                <th className="p-4">DOCUMENT DATE</th>
                                <th className="p-4 print:hidden">ACTION</th>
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
                                        <td className="p-4 print:hidden">
                                            <Link
                                                href={`/documents/${document.id}`}
                                                className="font-semibold text-blue-600 hover:underline"
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t p-4 text-sm print:hidden">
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
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
                {value}
            </p>
        </div>
    );
}
