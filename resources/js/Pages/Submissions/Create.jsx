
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

    return (
        <AppLayout>
            <Head title="Submit Document" />

            <div className="max-w-4xl mx-auto p-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Submit a Document
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Upload your document for Admin or Personnel review.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                    className="bg-white rounded-xl shadow p-6 space-y-5"
                >
                    <div>
                        <label className="block font-medium mb-2">Document Type</label>
                        <select
                            value={data.document_type}
                            onChange={e => setData('document_type', e.target.value)}
                            className="w-full border rounded-lg p-3"
                            required
                        >
                            <option value="">Select document type</option>
                            <option value="letter">Letter</option>
                            <option value="clearance">Clearance Form</option>
                            <option value="report">Report</option>
                        </select>
                        {errors.document_type && <p className="text-red-600 text-sm">{errors.document_type}</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-2">Document Title</label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                            className="w-full border rounded-lg p-3"
                            required
                        />
                        {errors.title && <p className="text-red-600 text-sm">{errors.title}</p>}
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="block font-medium mb-2">Sender</label>
                            <input
                                type="text"
                                value={data.sender}
                                onChange={e => setData('sender', e.target.value)}
                                className="w-full border rounded-lg p-3"
                                required
                            />
                            {errors.sender && <p className="text-red-600 text-sm">{errors.sender}</p>}
                        </div>

                        <div>
                            <label className="block font-medium mb-2">Recipient</label>
                            <input
                                type="text"
                                value={data.recipient}
                                onChange={e => setData('recipient', e.target.value)}
                                className="w-full border rounded-lg p-3"
                            />
                            {errors.recipient && <p className="text-red-600 text-sm">{errors.recipient}</p>}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="block font-medium mb-2">Document Date</label>
                            <input
                                type="date"
                                value={data.document_date}
                                onChange={e => setData('document_date', e.target.value)}
                                className="w-full border rounded-lg p-3"
                                required
                            />
                            {errors.document_date && <p className="text-red-600 text-sm">{errors.document_date}</p>}
                        </div>

                        <div>
                            <label className="block font-medium mb-2">Office</label>
                            <input
                                type="text"
                                value={data.office}
                                onChange={e => setData('office', e.target.value)}
                                className="w-full border rounded-lg p-3"
                                required
                            />
                            {errors.office && <p className="text-red-600 text-sm">{errors.office}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block font-medium mb-2">Description</label>
                        <textarea
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                            className="w-full border rounded-lg p-3"
                            rows="4"
                        />
                        {errors.description && <p className="text-red-600 text-sm">{errors.description}</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-2">Upload Attachment</label>
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            onChange={e => setData('attachment', e.target.files[0])}
                            className="w-full border rounded-lg p-3"
                            required
                        />
                        <p className="text-sm text-slate-500 mt-1">
                            Accepted: PDF, DOC, DOCX, JPG, JPEG, PNG. Maximum 10 MB.
                        </p>
                        {errors.attachment && <p className="text-red-600 text-sm">{errors.attachment}</p>}
                    </div>

                    <div className="flex justify-end gap-3">
                        <Link
                            href="/dashboard"
                            className="px-5 py-3 rounded-lg border text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="px-5 py-3 rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50"
                        >
                            {processing ? 'Submitting...' : 'Submit for Review'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
