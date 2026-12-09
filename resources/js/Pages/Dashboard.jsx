
import AppLayout from '../Layouts/AppLayout';
import { usePage } from '@inertiajs/react';

export default function Dashboard({
    counts = {},
    recentDocuments = [],
    recentLogs = [],
}) {
    const { auth } = usePage().props;
    const role = auth?.user?.role;
    const userName = auth?.user?.name || 'DOCUARCH';

    const documentCounts = [
        {
            title: 'Letters',
            value: Number(counts.letter) || 0,
            color: '#2563eb',
            light: 'bg-blue-100 text-blue-700',
        },
        {
            title: 'Clearance Forms',
            value: Number(counts.clearance) || 0,
            color: '#0f2d5c',
            light: 'bg-slate-200 text-slate-800',
        },
        {
            title: 'Reports',
            value: Number(counts.report) || 0,
            color: '#60a5fa',
            light: 'bg-sky-100 text-sky-700',
        },
    ];

    const totalDocuments = documentCounts.reduce(
        (total, item) => total + item.value,
        0
    );

    const circumference = 2 * Math.PI * 42;

    let accumulated = 0;

    const chartSegments = documentCounts.map((item) => {
        const percentage = totalDocuments > 0
            ? (item.value / totalDocuments) * 100
            : 0;

        const length = (percentage / 100) * circumference;

        const segment = {
            ...item,
            percentage,
            length,
            offset: accumulated,
        };

        accumulated += length;

        return segment;
    });

    return (
        <AppLayout title="Dashboard">
            {/* Welcome Section */}
            <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
                <div>
                    <h1 className="mb-2 text-2xl font-bold text-blue-950 sm:text-3xl">
                        Good day, {userName}!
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
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                <SummaryCard
                    title="Total documents"
                    value={counts.all ?? totalDocuments}
                />
                <SummaryCard
                    title="Letters"
                    value={counts.letter ?? 0}
                />
                <SummaryCard
                    title="Clearance forms"
                    value={counts.clearance ?? 0}
                />
                <SummaryCard
                    title="Reports"
                    value={counts.report ?? 0}
                />
            </div>

            {/* Dashboard Sections */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* Document Distribution Pie Chart */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5">
                        <h2 className="text-xl font-bold text-blue-950">
                            Document distribution
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Breakdown of archived documents by type.
                        </p>
                    </div>

                    {totalDocuments === 0 ? (
                        <div className="flex min-h-52 flex-col items-center justify-center text-center">
                            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl">
                                📊
                            </div>
                            <p className="font-semibold text-blue-950">
                                No documents yet
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                                Your document distribution will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
                            {/* Donut Chart */}
                            <div className="relative h-52 w-52 shrink-0">
                                <svg
                                    viewBox="0 0 100 100"
                                    className="h-full w-full -rotate-90"
                                    role="img"
                                    aria-label={`Document distribution: ${documentCounts.map(item => `${item.title} ${item.value}`).join(', ')}`}
                                >
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="42"
                                        fill="none"
                                        stroke="#e2e8f0"
                                        strokeWidth="14"
                                    />

                                    {chartSegments.map((segment) => (
                                        segment.value > 0 && (
                                            <circle
                                                key={segment.title}
                                                cx="50"
                                                cy="50"
                                                r="42"
                                                fill="none"
                                                stroke={segment.color}
                                                strokeWidth="14"
                                                strokeDasharray={`${segment.length} ${circumference}`}
                                                strokeDashoffset={-segment.offset}
                                                strokeLinecap="butt"
                                            />
                                        )
                                    ))}
                                </svg>

                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-bold text-blue-950">
                                        {totalDocuments}
                                    </span>
                                    <span className="text-sm font-medium text-slate-500">
                                        Total
                                    </span>
                                </div>
                            </div>

                            {/* Chart Legend */}
                            <div className="w-full space-y-4 sm:w-auto">
                                {chartSegments.map((item) => (
                                    <div
                                        key={item.title}
                                        className="flex items-center justify-between gap-5"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span
                                                className="h-3.5 w-3.5 shrink-0 rounded-full"
                                                style={{
                                                    backgroundColor: item.color,
                                                }}
                                            />

                                            <div>
                                                <p className="text-sm font-semibold text-blue-950">
                                                    {item.title}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {item.value} documents
                                                </p>
                                            </div>
                                        </div>

                                        <span className="text-sm font-bold text-blue-950">
                                            {item.percentage.toFixed(1)}%
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </section>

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
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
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
