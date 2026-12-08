
import AppLayout from '../Layouts/AppLayout';
import { usePage } from '@inertiajs/react';

export default function Dashboard({ counts, recentDocuments, recentLogs }) {
    const { auth } = usePage().props;
    const role = auth?.user?.role;

    return (
        <AppLayout title="Dashboard">
            {/* Welcome Section */}
            <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
                <div>
                    <h1 className="mb-2 text-2xl font-bold text-blue-950 sm:text-3xl">
                        Good day, DOCUARCH!
                    </h1>

                    <p className="text-slate-600">
                        Here's an overview of your archived documents.
                    </p>
                </div>

                {(role === 'admin' || role === 'personnel') && (
                    <a
                        href="/documents/create"
                        className="w-full rounded-lg bg-blue-600 px-5 py-3 text-center text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto sm:text-sm"
                    >
                        + Archive document
                    </a>
                )}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                <SummaryCard title="Total documents" value={counts.all} />
                <SummaryCard title="Letters" value={counts.letter} />
                <SummaryCard title="Clearance forms" value={counts.clearance} />
                <SummaryCard title="Reports" value={counts.report} />
            </div>

            {/* Dashboard Sections */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* Recently Archived */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <h2 className="mb-4 text-xl font-bold text-blue-950">
                        Recently archived
                    </h2>

                    {recentDocuments.length === 0 ? (
                        <p className="text-slate-500">
                            No archived documents yet.
                        </p>
                    ) : (
                        <div>
                            {/* Desktop Table */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-slate-200 bg-blue-50 text-blue-950">
                                            <th className="p-3 font-semibold">
                                                DOCUMENT NUMBER
                                            </th>
                                            <th className="p-3 font-semibold">
                                                TITLE
                                            </th>
                                            <th className="p-3 font-semibold">
                                                TYPE
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {recentDocuments.map((document) => (
                                            <tr
                                                key={document.id}
                                                className="border-b border-slate-100 transition hover:bg-blue-50/50"
                                            >
                                                <td className="p-3 font-medium text-blue-950">
                                                    {document.document_number}
                                                </td>

                                                <td className="p-3 text-slate-700">
                                                    {document.title}
                                                </td>

                                                <td className="p-3 capitalize text-slate-600">
                                                    {document.document_type}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Document Cards */}
                            <div className="space-y-3 md:hidden">
                                {recentDocuments.map((document) => (
                                    <div
                                        key={document.id}
                                        className="rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200"
                                    >
                                        <p className="break-words text-base font-semibold text-blue-950">
                                            {document.title}
                                        </p>

                                        <p className="mt-2 break-all text-sm text-slate-500">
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

                {/* Archive Activity */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <h2 className="mb-4 text-xl font-bold text-blue-950">
                        Archive activity
                    </h2>

                    {recentLogs.length === 0 ? (
                        <p className="text-slate-500">
                            No recent activity.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {recentLogs.map((log) => (
                                <div
                                    key={log.id}
                                    className="border-b border-slate-100 pb-3 last:border-0"
                                >
                                    <p className="font-semibold text-blue-950">
                                        {log.action}
                                    </p>

                                    <p className="text-sm text-slate-500">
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
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md sm:p-6">
            <p className="text-xs font-medium text-slate-500 sm:text-sm">
                {title}
            </p>

            <p className="mt-2 text-2xl font-bold text-blue-950 sm:text-3xl">
                {value}
            </p>

            <div className="mt-3 h-1 w-10 rounded-full bg-blue-600" />
        </div>
    );
}
