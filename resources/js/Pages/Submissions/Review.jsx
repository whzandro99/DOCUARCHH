
import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Review({ submissions }) {
    const records = submissions?.data || [];

    const approveSubmission = (id) => {
        if (confirm('Approve this submission and add it to the official archive?')) {
            router.post(`/submissions/${id}/approve`);
        }
    };

    const rejectSubmission = (id) => {
        const notes = prompt('Enter the reason for rejecting this submission:');

        if (notes && notes.trim()) {
            router.post(`/submissions/${id}/reject`, {
                review_notes: notes.trim(),
            });
        }
    };

    const statusStyle = {
        pending: 'bg-amber-100 text-amber-800',
        approved: 'bg-green-100 text-green-800',
        rejected: 'bg-red-100 text-red-800',
    };

    function formatDate(value) {
        if (!value) return 'N/A';

        return new Date(value).toLocaleString('en-PH', {
            timeZone: 'Asia/Manila',
            year: 'numeric',
            month: 'numeric',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
    }

    return (
        <AppLayout>
            <Head title="Review Submissions" />

            <div className="mx-auto max-w-7xl p-4 sm:p-6">
                {/* PAGE HEADING */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-blue-950">
                        Review Submissions
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Review documents submitted by Requesters before adding them to the official archive.
                    </p>
                </div>

                {/* SUBMISSIONS LIST */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    {records.length === 0 ? (
                        <div className="p-10 text-center">
                            <h2 className="text-lg font-semibold text-blue-950">
                                No submissions found
                            </h2>
                            <p className="mt-2 text-slate-500">
                                Requester submissions will appear here.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* DESKTOP TABLE */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-blue-950 text-white">
                                        <tr>
                                            <th className="p-4">Document</th>
                                            <th className="p-4">Type</th>
                                            <th className="p-4">Submitted By</th>
                                            <th className="p-4">Date Submitted</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Review Notes</th>
                                            <th className="p-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-slate-100">
                                        {records.map((submission) => (
                                            <tr
                                                key={submission.id}
                                                className="transition hover:bg-blue-50/50"
                                            >
                                                <td className="p-4">
                                                    <p className="break-words font-semibold text-blue-950">
                                                        {submission.title}
                                                    </p>
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        From: {submission.sender}
                                                    </p>

                                                    {submission.file_path && (
                                                        <a
                                                            href={`/submissions/${submission.id}/attachment`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="mt-2 inline-block font-semibold text-blue-700 hover:text-blue-900 hover:underline"
                                                        >
                                                            View Attachment
                                                        </a>
                                                    )}
                                                </td>

                                                <td className="p-4 capitalize text-slate-600">
                                                    {submission.document_type}
                                                </td>

                                                <td className="p-4 text-slate-600">
                                                    {submission.requester?.name || 'Unknown'}
                                                </td>

                                                <td className="whitespace-nowrap p-4 text-slate-600">
                                                    {formatDate(submission.created_at)}
                                                </td>

                                                <td className="p-4">
                                                    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle[submission.status] || 'bg-slate-100 text-slate-700'}`}>
                                                        {submission.status}
                                                    </span>
                                                </td>

                                                <td className="break-words p-4 text-slate-600">
                                                    {submission.review_notes || '—'}
                                                </td>

                                                <td className="p-4">
                                                    {submission.status === 'pending' ? (
                                                        <div className="flex min-w-24 flex-col gap-2">
                                                            <button
                                                                onClick={() => approveSubmission(submission.id)}
                                                                className="rounded-lg bg-green-600 px-3 py-2 font-semibold text-white transition hover:bg-green-700"
                                                            >
                                                                Approve
                                                            </button>

                                                            <button
                                                                onClick={() => rejectSubmission(submission.id)}
                                                                className="rounded-lg bg-red-600 px-3 py-2 font-semibold text-white transition hover:bg-red-700"
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <span className="text-slate-400">
                                                            Reviewed
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* MOBILE CARDS */}
                            <div className="space-y-3 p-4 md:hidden">
                                {records.map((submission) => (
                                    <div
                                        key={submission.id}
                                        className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200"
                                    >
                                        <h3 className="break-words font-semibold text-blue-950">
                                            {submission.title}
                                        </h3>

                                        <div className="mt-3 space-y-3 text-sm">
                                            <p className="text-slate-600">
                                                <strong className="text-blue-950">From:</strong>{' '}
                                                {submission.sender}
                                            </p>

                                            <p className="text-slate-600">
                                                <strong className="text-blue-950">Type:</strong>{' '}
                                                <span className="capitalize">
                                                    {submission.document_type}
                                                </span>
                                            </p>

                                            <p className="text-slate-600">
                                                <strong className="text-blue-950">Submitted By:</strong>{' '}
                                                {submission.requester?.name || 'Unknown'}
                                            </p>

                                            <p className="text-slate-600">
                                                <strong className="text-blue-950">Date Submitted:</strong>{' '}
                                                {formatDate(submission.created_at)}
                                            </p>

                                            <p className="text-slate-600">
                                                <strong className="text-blue-950">Status:</strong>{' '}
                                                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle[submission.status] || 'bg-slate-100 text-slate-700'}`}>
                                                    {submission.status}
                                                </span>
                                            </p>

                                            <p className="break-words text-slate-600">
                                                <strong className="text-blue-950">Review Notes:</strong>{' '}
                                                {submission.review_notes || '—'}
                                            </p>

                                            {submission.file_path && (
                                                <a
                                                    href={`/submissions/${submission.id}/attachment`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex min-h-11 w-full items-center justify-center rounded-lg border border-blue-950 px-4 py-2 font-semibold text-blue-950 transition hover:bg-blue-50"
                                                >
                                                    View Attachment
                                                </a>
                                            )}

                                            {submission.status === 'pending' ? (
                                                <div className="grid grid-cols-2 gap-2">
                                                    <button
                                                        onClick={() => approveSubmission(submission.id)}
                                                        className="min-h-11 rounded-lg bg-green-600 px-3 py-2 font-semibold text-white transition hover:bg-green-700"
                                                    >
                                                        Approve
                                                    </button>

                                                    <button
                                                        onClick={() => rejectSubmission(submission.id)}
                                                        className="min-h-11 rounded-lg bg-red-600 px-3 py-2 font-semibold text-white transition hover:bg-red-700"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            ) : (
                                                <p className="text-sm text-slate-400">
                                                    Reviewed
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* PAGINATION */}
                {submissions?.links && (
                    <div className="mt-5 flex flex-wrap gap-2">
                        {submissions.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                preserveScroll
                                className={`rounded-lg border px-3 py-2 text-sm transition ${
                                    link.active
                                        ? 'border-blue-950 bg-blue-950 text-white'
                                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                                } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
