
import AppLayout from '../Layouts/AppLayout';
import { usePage } from '@inertiajs/react';

export default function Dashboard({ counts, recentDocuments, recentLogs }) {
        const { auth } = usePage().props;
    const role = auth?.user?.role;

    return (
        <AppLayout title="Dashboard">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="mb-2 text-3xl font-bold text-gray-800">
                        Good day, DOCUARCH!
                    </h1>

                    <p className="text-gray-600">
                        Here's an overview of your archived documents.
                    </p>
                </div>

                
{(role === 'admin' || role === 'personnel') && (
    <a
        href="/documents/create"
        className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
    >
        + Archive document
    </a>
)}
</div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                        <div className="overflow-x-auto">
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
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
                {value}
            </p>
        </div>
    );
}
