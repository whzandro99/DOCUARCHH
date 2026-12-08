
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';

const senderOptions = [
    'Office of the University President',
    'Office of the Vice President',
    'College of Information and Computing Sciences',
    'Office of Student Affairs',
    "Registrar's Office",
    'Records Office',
    'Human Resource Management Office',
];

const officeOptions = [
    'Records Office',
    "Registrar's Office",
    'Human Resource Management Office',
    'Accounting Office',
    "Cashier's Office",
    'Office of Student Affairs',
    'Office of the University President',
    'College of Information and Computing Sciences',
];

function SearchableOffice({ label, options, value, onChange, error }) {
    const [other, setOther] = useState(
        options.includes(value) ? '' : value
    );
    const isOther = value !== '' && !options.includes(value);

    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label} *
            </label>

            <input
                list={`${label.replaceAll(' ', '-')}-options`}
                value={isOther ? 'Other' : value}
                onChange={(e) => {
                    const selected = e.target.value;

                    if (selected === 'Other') {
                        onChange(other);
                    } else {
                        setOther('');
                        onChange(selected);
                    }
                }}
                placeholder="Search or select an option..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
            />

            <datalist id={`${label.replaceAll(' ', '-')}-options`}>
                {options.map((option) => (
                    <option key={option} value={option} />
                ))}
                <option value="Other" />
            </datalist>

            {(isOther || (value === '' && other !== '')) && (
                <input
                    type="text"
                    value={other}
                    onChange={(e) => {
                        setOther(e.target.value);
                        onChange(e.target.value);
                    }}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
            )}

            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}

            <p className="mt-1 text-xs text-slate-500">
                Select an option or enter the name manually.
            </p>
        </div>
    );
}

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

    function submit(e) {
        e.preventDefault();

        post('/documents', {
            forceFormData: true,
        });
    }

    return (
        <AppLayout>
            <Head title="Archive Document" />

            <div className="mx-auto max-w-5xl space-y-6">
                <div>
                    <Link
                        href="/documents"
                        className="text-sm font-medium text-blue-600 hover:underline"
                    >
                        ← Back to Documents
                    </Link>

                    <h1 className="mt-2 text-2xl font-bold text-slate-800">
                        Archive a Document
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Create a new official document archive record.
                    </p>
                </div>

                <form
                    onSubmit={submit}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
                >
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-slate-800">
                            New Archive Record
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Enter the document details. DOCUARCH will assign
                            its document number automatically.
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
                            {errors.document_type && (
                                <p className="mt-1 text-sm text-red-600">{errors.document_type}</p>
                            )}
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
                                placeholder="Enter document title"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                            )}
                        </div>

                        <SearchableOffice
                            label="Sender"
                            options={senderOptions}
                            value={data.sender}
                            onChange={(value) => setData('sender', value)}
                            error={errors.sender}
                        />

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
                            {errors.recipient && (
                                <p className="mt-1 text-sm text-red-600">{errors.recipient}</p>
                            )}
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
                            {errors.document_date && (
                                <p className="mt-1 text-sm text-red-600">{errors.document_date}</p>
                            )}
                        </div>

                        <SearchableOffice
                            label="Responsible Office"
                            options={officeOptions}
                            value={data.office}
                            onChange={(value) => setData('office', value)}
                            error={errors.office}
                        />

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Description / Notes
                            </label>
                            <textarea
                                rows={4}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                maxLength={2000}
                                placeholder="Additional details (optional)"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                            />
                            {errors.description && (
                                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                            )}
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
                                PDF, DOC, DOCX, JPG or PNG · Maximum 10 MB
                            </p>
                            {errors.attachment && (
                                <p className="mt-1 text-sm text-red-600">{errors.attachment}</p>
                            )}
                        </div>
                    </div>

                    <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                        <Link
                            href="/documents"
                            className="rounded-lg border border-slate-300 px-5 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {processing ? 'Saving...' : 'Save to Archive'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
