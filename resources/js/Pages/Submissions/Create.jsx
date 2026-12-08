
import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        document_type: '',
        title: '',
        sender: '',
        recipient: '',
        document_date: '',
        office: '',
        description: '',
        attachment: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/submissions');
    };

    const inputStyle =
        'w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100';

    const labelStyle =
        'mb-2 block text-sm font-semibold text-blue-950';

    const errorStyle = 'mt-1 text-sm text-red-600';

    return (
        <AppLayout>
            <Head title="Submit Document" />

            <div className="mx-auto max-w-4xl p-4 sm:p-6">
                {/* PAGE HEADING */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-blue-950">
                        Submit a Document
                    </h1>
                    <p className="mt-1 text-sm text-slate-500 sm:text-base">
                        Upload your document for Admin or Personnel review.
                    </p>
                </div>

                {/* SUBMISSION FORM */}
                <form
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                    className="space-y-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
                >
                    {/* DOCUMENT TYPE */}
                    <div>
                        <label className={labelStyle}>
                            Document Type
                        </label>
                        <select
                            value={data.document_type}
                            onChange={e => setData('document_type', e.target.value)}
                            className={inputStyle}
                            required
                        >
                            <option value="">Select document type</option>
                            <option value="letter">Letter</option>
                            <option value="clearance">Clearance Form</option>
                            <option value="report">Report</option>
                        </select>
                        {errors.document_type && (
                            <p className={errorStyle}>{errors.document_type}</p>
                        )}
                    </div>

                    {/* DOCUMENT TITLE */}
                    <div>
                        <label className={labelStyle}>
                            Document Title
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                            className={inputStyle}
                            placeholder="Enter document title"
                            required
                        />
                        {errors.title && (
                            <p className={errorStyle}>{errors.title}</p>
                        )}
                    </div>

                    {/* SENDER AND RECIPIENT */}
                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label className={labelStyle}>Sender</label>
                            <input
                                type="text"
                                value={data.sender}
                                onChange={e => setData('sender', e.target.value)}
                                className={inputStyle}
                                placeholder="Enter sender name"
                                required
                            />
                            {errors.sender && (
                                <p className={errorStyle}>{errors.sender}</p>
                            )}
                        </div>

                        <div>
                            <label className={labelStyle}>Recipient</label>
                            <input
                                type="text"
                                value={data.recipient}
                                onChange={e => setData('recipient', e.target.value)}
                                className={inputStyle}
                                placeholder="Enter recipient name"
                            />
                            {errors.recipient && (
                                <p className={errorStyle}>{errors.recipient}</p>
                            )}
                        </div>
                    </div>

                    {/* DOCUMENT DATE AND OFFICE */}
                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label className={labelStyle}>
                                Document Date
                            </label>
                            <input
                                type="date"
                                value={data.document_date}
                                onChange={e => setData('document_date', e.target.value)}
                                className={inputStyle}
                                required
                            />
                            {errors.document_date && (
                                <p className={errorStyle}>{errors.document_date}</p>
                            )}
                        </div>

                        <div>
                            <label className={labelStyle}>Office</label>
                            <input
                                type="text"
                                value={data.office}
                                onChange={e => setData('office', e.target.value)}
                                className={inputStyle}
                                placeholder="Enter office or department"
                                required
                            />
                            {errors.office && (
                                <p className={errorStyle}>{errors.office}</p>
                            )}
                        </div>
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                        <label className={labelStyle}>Description</label>
                        <textarea
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                            className={inputStyle}
                            rows="4"
                            placeholder="Provide additional information about the document (optional)"
                        />
                        {errors.description && (
                            <p className={errorStyle}>{errors.description}</p>
                        )}
                    </div>

                    {/* ATTACHMENT */}
                    <div>
                        <label className={labelStyle}>
                            Upload Attachment
                        </label>
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            onChange={e => setData('attachment', e.target.files[0] || null)}
                            className={`${inputStyle} file:mr-3 file:rounded-md file:border-0 file:bg-blue-950 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-blue-900`}
                            required
                        />
                        <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                            Accepted: PDF, DOC, DOCX, JPG, JPEG, PNG. Maximum 10 MB.
                        </p>
                        {errors.attachment && (
                            <p className={errorStyle}>{errors.attachment}</p>
                        )}
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                        <Link
                            href="/dashboard"
                            className="rounded-lg border border-slate-300 px-5 py-3 text-center font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? 'Submitting...' : 'Submit for Review'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
