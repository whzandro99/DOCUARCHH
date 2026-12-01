
import AppLayout from '../Layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';

export default function Manual() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const role = user?.role;

    return (
        <AppLayout title="User Manual">
            <div className="mx-auto max-w-5xl space-y-6">

                {/* Welcome Header */}
                <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
                        DOCUARCH GUIDE
                    </p>

                    <h1 className="text-3xl font-bold text-gray-800">
                        User Manual
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Document Archiving System
                    </p>

                    <div className="mt-6 rounded-xl bg-blue-50 p-4">
                        <h2 className="font-semibold text-gray-800">
                            Welcome, {user?.name ?? 'User'}!
                        </h2>

                        <p className="mt-1 text-sm text-gray-600">
                            Your assigned role:
                            <span className="ml-2 font-bold capitalize text-blue-700">
                                {role}
                            </span>
                        </p>

                        <p className="mt-3 text-sm text-gray-600">
                            This guide will help you understand how to
                            navigate and use the DOCUARCH system.
                        </p>
                    </div>
                </section>

                {/* About DOCUARCH */}
                <ManualSection number="01" title="About DOCUARCH">
                    DOCUARCH is a centralized Document Archiving System
                    designed to organize, preserve, and provide access
                    to institutional documents.
                </ManualSection>

                {/* Dashboard */}
                <ManualSection number="02" title="Dashboard">
                    <p>
                        The Dashboard is the main page of the system.
                        It provides an overview of archived documents
                        and recent archive activities.
                    </p>
                    <ul>
                        <li>View document statistics.</li>
                        <li>Check recently archived documents.</li>
                        <li>Review recent archive activities.</li>
                    </ul>
                </ManualSection>

                {/* Viewing Documents */}
                <ManualSection number="03" title="Viewing Documents">
                    <ol>
                        <li>Open the Documents section from the navigation menu.</li>
                        <li>Browse the available archived document records.</li>
                        <li>Use the search or filter options to find a document.</li>
                        <li>Select a document to view its details.</li>
                        <li>Open an attachment if you are authorized to access it.</li>
                    </ol>
                </ManualSection>

                {/* Archiving */}
                {(role === 'admin' || role === 'personnel') && (
                    <ManualSection number="04" title="Archiving Documents">
                        <ol>
                            <li>Open the Documents section.</li>
                            <li>Select Archive Document.</li>
                            <li>Enter the required document information.</li>
                            <li>Attach a file if necessary.</li>
                            <li>Review the information before submitting.</li>
                            <li>Save the document to the archive.</li>
                        </ol>
                    </ManualSection>
                )}

                {/* Reports */}
                {(role === 'admin' || role === 'personnel') && (
                    <ManualSection number="05" title="Reports">
                        <ol>
                            <li>Open the Reports section.</li>
                            <li>Select the available document filters.</li>
                            <li>Review the generated document summary.</li>
                            <li>Use the print report option when needed.</li>
                        </ol>
                    </ManualSection>
                )}

                {/* User Management */}
                {role === 'admin' && (
                    <ManualSection number="06" title="User Management">
                        <ol>
                            <li>Open User Management.</li>
                            <li>View registered system users.</li>
                            <li>Create or edit user accounts when necessary.</li>
                            <li>Assign appropriate user roles.</li>
                            <li>Remove accounts only when authorized.</li>
                        </ol>
                    </ManualSection>
                )}

                {/* Roles */}
                <ManualSection number="07" title="User Roles and Permissions">
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-bold text-gray-800">Administrator</h3>
                            <p>Manages user accounts and has access to administrative features, document archiving, and reports.</p>
                        </div>

                        <div>
                            <h3 className="font-bold text-gray-800">Personnel</h3>
                            <p>Archives documents, views document records, and accesses reports.</p>
                        </div>

                        <div>
                            <h3 className="font-bold text-gray-800">Requester</h3>
                            <p>Views permitted archived documents and their details. Cannot archive, edit, or delete documents or access reports.</p>
                        </div>
                    </div>
                </ManualSection>

                {/* Reminders */}
                <ManualSection number="08" title="Important Reminders">
                    <ul>
                        <li>Keep your account password confidential.</li>
                        <li>Only access documents you are authorized to view.</li>
                        <li>Check document information before archiving.</li>
                        <li>Log out after using the system.</li>
                    </ul>
                </ManualSection>

                {/* Continue */}
                <section className="rounded-2xl bg-white p-6 text-center shadow-sm">
                    <h2 className="text-xl font-bold text-gray-800">
                        You're Ready to Use DOCUARCH!
                    </h2>

                    <p className="mt-2 text-sm text-gray-600">
                        You may now proceed to your dashboard.
                    </p>

                    <Link
                        href="/dashboard"
                        className="mt-5 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Continue to Dashboard
                    </Link>
                </section>

            </div>
        </AppLayout>
    );
}

function ManualSection({ number, title, children }) {
    return (
        <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
                <span className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-bold text-blue-700">
                    {number}
                </span>

                <h2 className="text-xl font-bold text-gray-800">
                    {title}
                </h2>
            </div>

            <div className="space-y-3 text-sm leading-7 text-gray-600">
                {children}
            </div>
        </section>
    );
}
