
import { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Index({ requests }) {
    const { props } = usePage();
    const items = requests?.data ?? [];

    const [selectedRequest, setSelectedRequest] = useState(null);
    const [reviewNotes, setReviewNotes] = useState('');
    const [processing, setProcessing] = useState(false);

    const formatDate = (date) => {
        if (!date) return '—';

        return new Date(date).toLocaleString('en-PH', {
            dateStyle: 'medium',
            timeStyle: 'short',
        });
    };

    const statusStyle = (status) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-700';
            case 'rejected':
                return 'bg-red-100 text-red-700';
            default:
                return 'bg-amber-100 text-amber-700';
        }
    };

    const approveRequest = (item) => {
        if (!window.confirm('Approve this download request?')) return;

        setProcessing(true);

        router.post(`/download-requests/${item.id}/approve`, {}, {
            preserveScroll: true,
            onFinish: () => setProcessing(false),
        });
    };

    const rejectRequest = (event) => {
        event.preventDefault();

        if (!selectedRequest) return;

        setProcessing(true);

        router.post(
            `/download-requests/${selectedRequest.id}/reject`,
            { review_notes: reviewNotes },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setSelectedRequest(null);
                    setReviewNotes('');
                },
                onFinish: () => setProcessing(false),
            }
        );
    };

    return (
        <AppLayout title="Download Requests">
            <div className="mx-auto max-w-7xl space-y-6">

                <div>
                    <h1 className="text-2xl font-bold text-blue-950">
                        Download Permission Requests
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Review and manage document download requests submitted by requesters.
                    </p>
                </div>

                {props.flash?.success && (
                    <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                        {props.flash.success}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Total Requests</p>
                        <p className="mt-2 text-3xl font-bold text-blue-950">
                            {requests?.total ?? items.length}
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Pending on This Page</p>
                        <p className="mt-2 text-3xl font-bold text-amber-600">
                            {items.filter((item) => item.status === 'pending').length}
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">Approved on This Page</p>
                        <p className="mt-2 text-3xl font-bold text-green-600">
                            {items.filter((item) => item.status === 'approved').length}
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 p-5">
                        <h2 className="font-semibold text-blue-950">
                            All Download Requests
                        </h2>
                    </div>

                    {items.length === 0 ? (
                        <div className="p-10 text-center">
                            <p className="font-semibold text-slate-700">
                                No download requests found.
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                                New requests from users will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {items.map((item) => (
                                <div key={item.id} className="space-y-4 p-5">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-semibold text-blue-950">
                                                {item.document?.title || 'Untitled Document'}
                                            </h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                Document No.: {item.document?.document_number || 'Not available'}
                                            </p>
                                        </div>

                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(item.status)}`}>
                                            {item.status}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                                        <div>
                                            <p className="text-xs text-slate-400">Requester</p>
                                            <p className="font-medium text-slate-700">
                                                {item.requester?.name || 'Unknown User'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400">Request Date</p>
                                            <p className="text-slate-700">
                                                {formatDate(item.created_at)}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400">Reviewed By</p>
                                            <p className="text-slate-700">
                                                {item.reviewer?.name || 'Not reviewed'}
                                            </p>
                                        </div>
                                    </div>

                                    {item.review_notes && (
                                        <div className="rounded-lg bg-slate-50 p-3 text-sm">
                                            <p className="text-xs font-semibold text-slate-500">
                                                Review Notes
                                            </p>
                                            <p className="mt-1 text-slate-700">
                                                {item.review_notes}
                                            </p>
                                        </div>
                                    )}

                                    {item.status === 'pending' && (
                                        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                                            <button
                                                type="button"
                                                disabled={processing}
                                                onClick={() => approveRequest(item)}
                                                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                                            >
                                                Approve
                                            </button>

                                            <button
                                                type="button"
                                                disabled={processing}
                                                onClick={() => {
                                                    setSelectedRequest(item);
                                                    setReviewNotes('');
                                                }}
                                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {requests?.links?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {requests.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                preserveScroll
                                className={`rounded-lg border px-3 py-2 text-sm ${
                                    link.active
                                        ? 'border-blue-600 bg-blue-600 text-white'
                                        : 'border-slate-200 bg-white text-slate-600'
                                } ${!link.url ? 'pointer-events-none opacity-40' : 'hover:bg-blue-50'}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>

            {selectedRequest && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4">
                    <form
                        onSubmit={rejectRequest}
                        className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-xl"
                    >
                        <div>
                            <h2 className="text-lg font-bold text-blue-950">
                                Reject Download Request
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                You may provide a reason for rejecting this request.
                            </p>
                        </div>

                        <textarea
                            value={reviewNotes}
                            onChange={(event) => setReviewNotes(event.target.value)}
                            maxLength={1000}
                            rows={4}
                            placeholder="Enter review notes (optional)..."
                            className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                disabled={processing}
                                onClick={() => setSelectedRequest(null)}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                            >
                                {processing ? 'Processing...' : 'Confirm Reject'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </AppLayout>
    );
}
