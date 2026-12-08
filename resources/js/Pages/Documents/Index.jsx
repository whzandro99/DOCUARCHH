
import { router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';

export default function Index({ documents, filters }) {
    const [search, setSearch] = useState(filters.q || '');
    const [type, setType] = useState(filters.type || '');
    const [date, setDate] = useState(filters.date || '');

    function formatDocumentDate(value) {
        if (!value) return 'N/A';

        return new Date(value).toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            timeZone: 'Asia/Manila',
        });
    }

    function applyFilters(e) {
        e.preventDefault();

        router.get('/documents', {
            q: search,
            type: type,
            date: date,
        }, {
            preserveState: true,
            replace: true,
        });
    }

    function clearFilters() {
        setSearch('');
        setType('');
        setDate('');
        router.get('/documents');
    }

    return (
        <AppLayout title="Documents">
            {/* PAGE HEADING */}
            <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
                        Archived Documents
                    </h1>
                    <p className="mt-1 text-sm text-slate-600 sm:text-base">
                        Browse and manage your archived records.
                    </p>
                </div>

                <a
                    href="/documents/create"
                    className="w-full rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto"
                >
                    + Archive document
                </a>
            </div>

            {/* SEARCH AND FILTERS */}
            <section className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <form onSubmit={applyFilters}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-blue-950">
                                Search
                            </label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Document number, title, sender..."
                                className="min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-blue-950">
                                Document type
                            </label>
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            >
                                <option value="">All types</option>
                                <option value="letter">Letter</option>
                                <option value="clearance">Clearance</option>
                                <option value="report">Report</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-blue-950">
                                Document date
                            </label>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div className="flex items-end gap-2">
                            <button
                                type="submit"
                                className="min-h-11 flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Search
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

            {/* DOCUMENT LIST */}
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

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
                                            {formatDocumentDate(document.document_date)}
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
                        <p className="py-6 text-center text-slate-500">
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

                                    <p className="break-words text-slate-600">
                                        <span className="font-semibold text-blue-950">
                                            Document date:
                                        </span>{' '}
                                        {formatDocumentDate(document.document_date)}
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
