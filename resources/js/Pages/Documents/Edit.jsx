
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Edit({ document }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        document_type: document.document_type || '',
        title: document.title || '',
        sender: document.sender || '',
        recipient: document.recipient || '',
        document_date: document.document_date
            ? String(document.document_date).slice(0, 10)
            : '',
        office: document.office || '',
        description: document.description || '',
        attachment: null,
    });

    function submit(e) {
        e.preventDefault();

        post(`/documents/${document.id}`, {
            forceFormData: true,
        });
    }

    return (
        <AppLayout>
            <Head title="Edit Document" />

            <div className="mx-auto max-w-5xl space-y-6">
                <div>
                    <Link
                        href={`/documents/${document.id}`}
                        className="text-sm font-medium text-blue-600 hover:underline"
                    >
                        ← Back to Document Details
                    </Link>

                    <h1 className="mt-2 text-2xl font-bold text-slate-800">
                        Edit Document Record
                    </h1>
                </div>

                <form
                    onSubmit={submit}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
                >
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-slate-800">
                            Update {document.document_number}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            The original document number will remain unchanged.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Document Type *
                            </label>
                            <select
                                value={data.document_type}
                                onChange={(e) => setData('document_type', e.target.value)}
                                required
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            >
                                <option value="">Select type</option>
                                <option value="letter">Letter</option>
                                <option value="clearance">Clearance Form</option>
                                <option value="report">Report</option>
                            </select>
                            {errors.document_type && <Error>{errors.document_type}</Error>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Document Title *
                            </label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                maxLength={200}
                                required
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            />
                            {errors.title && <Error>{errors.title}</Error>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Sender *
                            </label>
                            <input
                                type="text"
                                value={data.sender}
                                onChange={(e) => setData('sender', e.target.value)}
                                required
                                placeholder="Name or originating office"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            />
                            {errors.sender && <Error>{errors.sender}</Error>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Recipient
                            </label>
                            <input
                                type="text"
                                value={data.recipient}
                                onChange={(e) => setData('recipient', e.target.value)}
                                placeholder="Recipient name or office"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            />
                            {errors.recipient && <Error>{errors.recipient}</Error>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Document Date *
                            </label>
                            <input
                                type="date"
                                value={data.document_date}
                                onChange={(e) => setData('document_date', e.target.value)}
                                required
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            />
                            {errors.document_date && <Error>{errors.document_date}</Error>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Responsible Office *
                            </label>
                            <input
                                type="text"
                                value={data.office}
                                onChange={(e) => setData('office', e.target.value)}
                                required
                                placeholder="e.g. Records Office"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            />
                            {errors.office && <Error>{errors.office}</Error>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Description / Notes
                            </label>
                            <textarea
                                rows={4}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Additional details (optional)"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            />
                            {errors.description && <Error>{errors.description}</Error>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Digital Attachment (Optional)
                            </label>
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                onChange={(e) => setData('attachment', e.target.files[0] || null)}
                                className="w-full rounded-lg border border-slate-300 p-2 text-sm"
                            />
                            <p className="mt-1 text-xs text-slate-500">
                                PDF, DOC, DOCX, JPG or PNG · Maximum 10 MB.
                                Leave empty to keep the existing attachment.
                            </p>
                            {errors.attachment && <Error>{errors.attachment}</Error>}
                        </div>
                    </div>

                    <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                        <Link
                            href={`/documents/${document.id}`}
                            className="rounded-lg border border-slate-300 px-5 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                        >
                            {processing ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}

function Error({ children }) {
    return <p className="mt-1 text-sm text-red-600">{children}</p>;
}
