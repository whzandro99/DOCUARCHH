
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

    return (
        <AppLayout>
            <Head title="My Submissions" />

            <div className="max-w-6xl mx-auto p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            My Submissions
                        </h1>
                        <p className="text-slate-500 mt-1">
                            Track the documents you have submitted for review.
                        </p>
                    </div>

                    <Link
                        href="/submissions/create"
                        className="px-5 py-3 rounded-lg bg-blue-700 text-white hover:bg-blue-800 text-center"
                    >
                        + Submit Document
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow overflow-hidden">
                    {records.length === 0 ? (
                        <div className="p-10 text-center">
                            <h2 className="text-lg font-semibold text-slate-700">
                                No submissions yet
                            </h2>
                            <p className="text-slate-500 mt-2">
                                Your submitted documents will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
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
                                            <td className="p-4 font-medium text-slate-800">
                                                {submission.title}
                                            </td>
                                            <td className="p-4 capitalize text-slate-600">
                                                {submission.document_type}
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
