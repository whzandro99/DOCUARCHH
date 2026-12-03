
import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Index({ submissions }) {
    const records = submissions?.data || [];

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
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
    }

    return (
        <AppLayout>
            <Head title="My Submissions" />

            <div className="mx-auto max-w-6xl p-4 sm:p-6">
                {/* PAGE HEADING */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            My Submissions
                        </h1>
                        <p className="mt-1 text-sm text-slate-500 sm:text-base">
                            Track the documents you have submitted for review.
                        </p>
                    </div>

                    <Link
                        href="/submissions/create"
                        className="w-full rounded-lg bg-blue-700 px-5 py-3 text-center font-semibold text-white hover:bg-blue-800 sm:w-auto"
                    >
                        + Submit Document
                    </Link>
                </div>

                {/* SUBMISSIONS LIST */}
                <div className="overflow-hidden rounded-xl bg-white shadow">
                    {records.length === 0 ? (
                        <div className="p-10 text-center">
                            <h2 className="text-lg font-semibold text-slate-700">
                                No submissions yet
                            </h2>
                            <p className="mt-2 text-slate-500">
                                Your submitted documents will appear here.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* DESKTOP TABLE */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-slate-50 text-slate-600">
                                        <tr>
                                            <th className="p-4">Document</th>
                                            <th className="p-4">Type</th>
                                            <th className="p-4">Date Submitted</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Review Notes</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-slate-100">
                                        {records.map((submission) => (
                                            <tr key={submission.id}>
                                                <td className="break-words p-4 font-medium text-slate-800">
                                                    {submission.title}
                                                </td>
                                                <td className="p-4 capitalize text-slate-600">
                                                    {submission.document_type}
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
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* MOBILE SUBMISSION CARDS */}
                            <div className="space-y-3 p-4 md:hidden">
                                {records.map((submission) => (
                                    <div
                                        key={submission.id}
                                        className="rounded-xl border border-slate-200 p-4"
                                    >
                                        <h3 className="break-words text-base font-semibold text-slate-800">
                                            {submission.title}
                                        </h3>

                                        <div className="mt-3 space-y-3 text-sm">
                                            <p className="text-slate-600">
                                                <span className="font-semibold text-slate-700">
                                                    Type:
                                                </span>{' '}
                                                <span className="capitalize">
                                                    {submission.document_type}
                                                </span>
                                            </p>

                                            <p className="break-words text-slate-600">
                                                <span className="font-semibold text-slate-700">
                                                    Date Submitted:
                                                </span>{' '}
                                                {formatDate(submission.created_at)}
                                            </p>

                                            <div className="text-slate-600">
                                                <span className="font-semibold text-slate-700">
                                                    Status:
                                                </span>{' '}
                                                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle[submission.status] || 'bg-slate-100 text-slate-700'}`}>
                                                    {submission.status}
                                                </span>
                                            </div>

                                            <p className="break-words text-slate-600">
                                                <span className="font-semibold text-slate-700">
                                                    Review Notes:
                                                </span>{' '}
                                                {submission.review_notes || '—'}
                                            </p>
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
                                className={`rounded border px-3 py-2 text-sm ${
                                    link.active
                                        ? 'border-blue-700 bg-blue-700 text-white'
                                        : 'bg-white text-slate-700'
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
