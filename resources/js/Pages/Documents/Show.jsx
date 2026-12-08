
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Show({ document, flash }) {
    const extension = document.file_path
        ? document.file_path.split('.').pop().toLowerCase()
        : '';

    const fileUrl = document.file_path
        ? `/documents/${document.id}/attachment`
        : null;

    const isImage = ['jpg', 'jpeg', 'png'].includes(extension);
    const isPdf = extension === 'pdf';

    const formatDate = (date) => {
        if (!date) return '—';

        return new Date(date).toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <AppLayout>
            <Head title={document.document_number} />

            <div className="mx-auto max-w-6xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <Link
                            href="/documents"
                            className="text-sm font-medium text-blue-600 hover:underline"
                        >
                            ← Back to Documents
                        </Link>

                        <h1 className="mt-2 text-2xl font-bold text-slate-800">
                            Document Details
                        </h1>
                        <p className="text-sm text-slate-500">
                            {document.document_number}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {fileUrl && (
                            <a
                                href={fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                            >
                                View Original File
                            </a>
                        )}

                        <button
                            onClick={() => window.print()}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                        >
                            Print Archive Record
                        </button>

                        {document.can_edit && (
                            <Link
                                href={`/documents/${document.id}/edit`}
                                className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                            >
                                Edit
                            </Link>
                        )}
                    </div>
                </div>

                {flash?.success && (
                    <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                        {flash.success}
                    </div>
                )}

                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm print:hidden">
                    <h2 className="mb-4 text-lg font-bold text-slate-800">
                        Attachment Preview
                    </h2>

                    {!fileUrl ? (
                        <p className="rounded-lg bg-slate-50 p-6 text-center text-slate-500">
                            No attachment uploaded for this document.
                        </p>
                    ) : isImage ? (
                        <div className="rounded-lg bg-slate-50 p-3">
                            <img
                                src={fileUrl}
                                alt="Document attachment preview"
                                className="mx-auto max-h-[650px] max-w-full object-contain"
                            />
                        </div>
                    ) : isPdf ? (
                        <iframe
                            src={fileUrl}
                            title="PDF document preview"
                            className="h-[650px] w-full rounded-lg border border-slate-200"
                        />
                    ) : (
                        <div className="rounded-lg bg-slate-50 p-6 text-center">
                            <p className="font-medium text-slate-700">
                                Preview is not available for this file type.
                            </p>
                            <a
                                href={fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-3 inline-block text-blue-600 hover:underline"
                            >
                                Open original file
                            </a>
                        </div>
                    )}
                </section>

                <section className="archive-record rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-6 border-b-2 border-slate-800 pb-4 text-center">
                        <h2 className="text-xl font-extrabold tracking-wide text-slate-900">
                            DOCUARCH
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            DOCUMENT ARCHIVE RECORD
                        </p>
                        <p className="mt-3 font-bold text-slate-800">
                            {document.document_number}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Field label="Document Type" value={document.document_type} />
                        <Field label="Title" value={document.title} />
                        <Field label="Sender" value={document.sender} />
                        <Field label="Recipient" value={document.recipient} />
                        <Field label="Document Date" value={formatDate(document.document_date)} />
                        <Field label="Office" value={document.office} />

                        <div className="border-b border-slate-200 pb-3 sm:col-span-2">
                            <p className="mb-1 text-xs font-medium text-slate-500">
                                Description
                            </p>
                            <p className="whitespace-pre-wrap break-words text-sm text-slate-800">
                                {document.description || '—'}
                            </p>
                        </div>

                        <Field
                            label="Archived By"
                            value={document.creator?.name}
                        />
                        <Field
                            label="Date Archived"
                            value={formatDate(document.created_at)}
                        />
                    </div>

                    <div className="mt-8 border-t border-slate-300 pt-4 text-xs text-slate-500">
                        Generated from the DOCUARCH Document Archiving System.
                    </div>
                </section>

                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm print:hidden">
                    <h2 className="mb-4 text-lg font-bold text-slate-800">
                        Archive Activity Logs
                    </h2>

                    {document.logs?.length ? (
                        <div className="space-y-3">
                            {document.logs.map((log) => (
                                <div
                                    key={log.id}
                                    className="border-b border-slate-100 pb-3 last:border-0"
                                >
                                    <p className="font-semibold text-slate-800">
                                        {log.action}
                                    </p>
                                    <p className="text-sm text-slate-600">
                                        {log.details}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        {log.user?.name || 'Unknown user'} · {formatDate(log.created_at)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-500">
                            No activity logs available.
                        </p>
                    )}
                </section>
            </div>

            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }

                    .archive-record,
                    .archive-record * {
                        visibility: visible;
                    }

                    .archive-record {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        border: none;
                        box-shadow: none;
                    }
                }
            `}</style>
        </AppLayout>
    );
}

function Field({ label, value }) {
    return (
        <div className="min-w-0 border-b border-slate-200 pb-3">
            <p className="mb-1 text-xs font-medium text-slate-500">{label}</p>
            <p className="break-words text-sm font-semibold text-slate-800">
                {value || '—'}
            </p>
        </div>
    );
}
