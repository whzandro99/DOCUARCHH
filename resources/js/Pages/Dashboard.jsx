
import AppLayout from '../Layouts/AppLayout';
import { usePage } from '@inertiajs/react';

export default function Dashboard({ counts, recentDocuments, recentLogs }) {
        const { auth } = usePage().props;
    const role = auth?.user?.role;

    return (
        <AppLayout title="Dashboard">
            <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
                <div>
<h1 className="mb-2 text-2xl font-bold text-gray-800 sm:text-3xl">                        Good day, DOCUARCH!
                    </h1>

                    <p className="text-gray-600">
                        Here's an overview of your archived documents.
                    </p>
                </div>

                
{(role === 'admin' || role === 'personnel') && (
    <a
        href="/documents/create"
        className="w-full rounded-lg bg-blue-600 px-5 py-3 text-center text-base font-semibold text-white hover:bg-blue-700 sm:w-auto sm:text-sm"
    >
        + Archive document
    </a>
)}
</div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                <SummaryCard title="Total documents" value={counts.all} />
                <SummaryCard title="Letters" value={counts.letter} />
                <SummaryCard title="Clearance forms" value={counts.clearance} />
                <SummaryCard title="Reports" value={counts.report} />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <section className="rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-xl font-semibold text-gray-800">
                        Recently archived
                    </h2>

                    {recentDocuments.length === 0 ? (
                        <p className="text-gray-500">
                            No archived documents yet.
                        </p>
                    ) : (
                        
<div>
    {/* Desktop table */}
    <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-sm">
            <thead>
                <tr className="border-b text-gray-500">
                    <th className="p-3">DOCUMENT NUMBER</th>
                    <th className="p-3">TITLE</th>
                    <th className="p-3">TYPE</th>
                </tr>
            </thead>

            <tbody>
                {recentDocuments.map((document) => (
                    <tr key={document.id} className="border-b">
                        <td className="p-3 font-medium">
                            {document.document_number}
                        </td>
                        <td className="p-3">
                            {document.title}
                        </td>
                        <td className="p-3 capitalize">
                            {document.document_type}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>

    {/* Mobile document cards */}
    <div className="space-y-3 md:hidden">
        {recentDocuments.map((document) => (
            <div
                key={document.id}
                className="rounded-lg border border-gray-200 bg-gray-50 p-4"
            >
                <p className="break-words text-base font-semibold text-gray-800">
                    {document.title}
                </p>

                <p className="mt-2 break-all text-sm text-gray-500">
                    {document.document_number}
                </p>

                <span className="mt-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                    {document.document_type}
                </span>
            </div>
        ))}
    </div>
</div>

                    )}
                </section>

                <section className="rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-xl font-semibold text-gray-800">
                        Archive activity
                    </h2>

                    {recentLogs.length === 0 ? (
                        <p className="text-gray-500">
                            No recent activity.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {recentLogs.map((log) => (
                                <div key={log.id} className="border-b pb-3">
                                    <p className="font-semibold text-gray-800">
                                        {log.action}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {log.document?.document_number ?? 'Document'} ·{' '}
                                        {log.user?.name ?? 'System user'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </AppLayout>
    );
}

function SummaryCard({ title, value }) {
    return (
        <div className="rounded-xl bg-white p-4 shadow-sm sm:p-6">
            <p className="text-xs text-gray-500 sm:text-sm">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                {value}
            </p>
        </div>
    );
}