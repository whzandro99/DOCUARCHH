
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

    return (
        <AppLayout>
            <Head title="Review Submissions" />

            <div className="max-w-7xl mx-auto p-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Review Submissions
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Review documents submitted by Requesters before adding them to the official archive.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow overflow-hidden">
                    {records.length === 0 ? (
                        <div className="p-10 text-center">
                            <h2 className="text-lg font-semibold text-slate-700">
                                No submissions found
                            </h2>
                            <p className="text-slate-500 mt-2">
                                Requester submissions will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-600">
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
                                        <tr key={submission.id}>
                                            <td className="p-4">
    <p className="font-semibold text-slate-800">
        {submission.title}
    </p>

    <p className="text-xs text-slate-500 mt-1">
        From: {submission.sender}
    </p>

    <a
        href={`/submissions/${submission.id}/attachment`}
        className="inline-block mt-2 text-blue-700 hover:underline font-medium"
    >
        View / Download Attachment
    </a>
</td>

<a
    href={`/submissions/${submission.id}/attachment`}
    className="inline-block mt-2 text-blue-700 hover:underline font-medium"
>
    View / Download Attachment
</a>

                                            <td className="p-4 capitalize text-slate-600">
                                                {submission.document_type}
                                            </td>

                                            <td className="p-4 text-slate-600">
                                                {submission.requester?.name || 'Unknown'}
                                            </td>

                                            <td className="p-4 text-slate-600">
                                                {new Date(submission.created_at).toLocaleString('en-PH', {
                                                    timeZone: 'Asia/Manila',
                                                })}
                                            </td>

                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusStyle[submission.status] || 'bg-slate-100 text-slate-700'}`}>
                                                    {submission.status}
                                                </span>
                                            </td>

                                            <td className="p-4 text-slate-600">
                                                {submission.review_notes || '—'}
                                            </td>

                                            <td className="p-4">
                                                {submission.status === 'pending' ? (
                                                    <div className="flex flex-col gap-2 min-w-24">
                                                        <button
                                                            onClick={() => approveSubmission(submission.id)}
                                                            className="px-3 py-2 rounded bg-green-600 text-white hover:bg-green-700"
                                                        >
                                                            Approve
                                                        </button>

                                                        <button
                                                            onClick={() => rejectSubmission(submission.id)}
                                                            className="px-3 py-2 rounded bg-red-600 text-white hover:bg-red-700"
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
                    )}
                </div>

                {submissions?.links && (
                    <div className="flex flex-wrap gap-2 mt-5">
                        {submissions.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                preserveScroll
                                className={`px-3 py-2 rounded border text-sm ${
                                    link.active
                                        ? 'bg-blue-700 text-white border-blue-700'
                                        : 'bg-white text-slate-700'
                                } ${!link.url ? 'opacity-50 pointer-events-none' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
