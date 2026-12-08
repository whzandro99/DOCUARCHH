
import AppLayout from '../Layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';

const sections = [
    { id: 'introduction', number: '01', title: 'Introduction' },
    { id: 'getting-started', number: '02', title: 'Getting Started' },
    { id: 'dashboard', number: '03', title: 'Dashboard' },
    { id: 'roles', number: '04', title: 'User Roles' },
    { id: 'documents', number: '05', title: 'Document Management' },
    { id: 'submissions', number: '06', title: 'Document Submissions' },
    { id: 'reports', number: '07', title: 'Reports & Summaries' },
    { id: 'users', number: '08', title: 'User Management' },
    { id: 'security', number: '09', title: 'Security & Privacy' },
    { id: 'troubleshooting', number: '10', title: 'Troubleshooting' },
];

export default function Manual() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const role = user?.role;

    const isAdmin = role === 'admin';
    const isPersonnel = role === 'personnel';
    const isRequester = role === 'requester';
    const canArchive = isAdmin || isPersonnel;
    const canReview = isAdmin || isPersonnel;

    return (
        <AppLayout title="User Manual">
            <div className="mx-auto max-w-6xl space-y-8 pb-10">

                {/* HERO */}
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 p-6 text-white shadow-xl sm:p-10">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

                    <div className="relative z-10 max-w-3xl">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
                            <span className="h-2 w-2 rounded-full bg-cyan-300" />
                            DOCUARCH Official User Guide
                        </div>

                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-500 text-3xl font-black shadow-lg shadow-blue-950/40">
                                D
                            </div>

                            <div>
                                <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">
                                    Document Archiving System
                                </p>
                                <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
                                    User Manual
                                </h1>
                                <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                                    Everything you need to know about using DOCUARCH.
                                    Learn how to navigate the system, manage archived
                                    documents, submit files, and understand your account permissions.
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="#contents"
                                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-900 shadow-lg transition hover:bg-blue-50"
                            >
                                Explore the Guide →
                            </a>

                            <Link
                                href="/dashboard"
                                className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                            >
                                Go to Dashboard
                            </Link>
                        </div>
                    </div>

                    <div className="relative z-10 mt-9 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3">
                        <div>
                            <p className="text-2xl font-black">03</p>
                            <p className="mt-1 text-xs text-blue-200">User Roles</p>
                        </div>
                        <div>
                            <p className="text-2xl font-black">10</p>
                            <p className="mt-1 text-xs text-blue-200">Guide Sections</p>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                            <p className="text-2xl font-black">24/7</p>
                            <p className="mt-1 text-xs text-blue-200">Guide Reference</p>
                        </div>
                    </div>
                </section>

                {/* PERSONAL WELCOME */}
                <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                                Welcome to DOCUARCH
                            </p>
                            <h2 className="mt-1 text-xl font-bold text-slate-800">
                                Hello, {user?.name ?? 'User'}!
                            </h2>
                            <p className="mt-1 text-sm leading-6 text-slate-500">
                                Use this manual as your reference whenever you need help
                                navigating the system.
                            </p>
                        </div>

                        <div className="flex w-fit items-center gap-3 rounded-xl bg-blue-50 px-4 py-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                                <span className="text-sm font-bold">
                                    {role === 'admin' ? 'A' : role === 'personnel' ? 'P' : 'R'}
                                </span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                    Your account role
                                </p>
                                <p className="text-sm font-bold capitalize text-blue-800">
                                    {role ?? 'User'}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* TABLE OF CONTENTS */}
                <section id="contents" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                            Quick Navigation
                        </p>
                        <h2 className="mt-1 text-2xl font-black text-slate-800">
                            Table of Contents
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Select a section to jump directly to the instructions you need.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {sections.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                className="group flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                            >
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-black text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                                    {section.number}
                                </span>
                                <span className="flex-1 text-sm font-bold text-slate-700 group-hover:text-blue-700">
                                    {section.title}
                                </span>
                                <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                                    →
                                </span>
                            </a>
                        ))}
                    </div>
                </section>

                {/* 01 INTRODUCTION */}
                <ManualSection
                    id="introduction"
                    number="01"
                    label="Getting to know the system"
                    title="Introduction to DOCUARCH"
                    description="Understand the purpose and main functions of the system."
                >
                    <p>
                        DOCUARCH is a Document Archiving System designed to help
                        organize, store, manage, and retrieve institutional documents
                        in a structured digital environment.
                    </p>

                    <p>
                        It provides authorized users with a centralized place to
                        access document records, while helping administrators and
                        personnel maintain an organized archive.
                    </p>

                    <div className="grid gap-3 pt-2 sm:grid-cols-3">
                        <FeatureCard
                            icon="📁"
                            title="Organized Archives"
                            description="Keep document records arranged and accessible."
                        />
                        <FeatureCard
                            icon="🔎"
                            title="Easy Searching"
                            description="Find archived records using available search and filter tools."
                        />
                        <FeatureCard
                            icon="🔐"
                            title="Role-Based Access"
                            description="Provide system features according to assigned user roles."
                        />
                    </div>

                    <InfoBox title="Supported document categories" type="info">
                        DOCUARCH organizes documents into three main categories:
                        <ul className="mt-2 list-disc space-y-1 pl-5">
                            <li>Letters</li>
                            <li>Clearance Forms</li>
                            <li>Reports</li>
                        </ul>
                    </InfoBox>
                </ManualSection>

                {/* 02 GETTING STARTED */}
                <ManualSection
                    id="getting-started"
                    number="02"
                    label="First steps"
                    title="Getting Started"
                    description="Learn how to access your account and begin using DOCUARCH."
                >
                    <h3 className="font-bold text-slate-800">Logging in</h3>
                    <StepList items={[
                        'Open the DOCUARCH website using the link provided by your system administrator.',
                        'Enter your registered email address.',
                        'Enter your account password.',
                        'Select the Login button.',
                        'After successful authentication, you will be redirected to your dashboard.',
                    ]} />

                    <div className="my-5 border-t border-slate-100" />

                    <h3 className="font-bold text-slate-800">Creating an account</h3>
                    <StepList items={[
                        'Open the registration page.',
                        'Enter the required account information.',
                        'Provide your name, email address, and password.',
                        'Choose an available role: Requester or Personnel.',
                        'Submit the registration form.',
                    ]} />

                    <InfoBox title="Administrator accounts" type="warning">
                        Administrator is not an available public registration role.
                        Administrative accounts are managed separately by authorized personnel.
                    </InfoBox>

                    <InfoBox title="Password reminder" type="tip">
                        Use a secure password and never share your login credentials
                        with another person.
                    </InfoBox>
                </ManualSection>

                {/* 03 DASHBOARD */}
                <ManualSection
                    id="dashboard"
                    number="03"
                    label="System navigation"
                    title="Understanding the Dashboard"
                    description="The dashboard provides an overview of your DOCUARCH activities."
                >
                    <p>
                        After logging in, the dashboard serves as the main starting
                        point of the system. The information and available actions
                        depend on your assigned role.
                    </p>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <FeatureCard
                            icon="📊"
                            title="Document Statistics"
                            description="View summarized counts of archived documents."
                        />
                        <FeatureCard
                            icon="🕒"
                            title="Recent Documents"
                            description="Review recently archived document records."
                        />
                        <FeatureCard
                            icon="🧭"
                            title="Navigation Menu"
                            description="Open the available pages and system modules."
                        />
                        <FeatureCard
                            icon="⚡"
                            title="Quick Actions"
                            description="Access actions made available to your role."
                        />
                    </div>

                    <h3 className="pt-3 font-bold text-slate-800">
                        Navigating the system
                    </h3>
                    <StepList items={[
                        'Use the navigation menu to open the section you need.',
                        'Select Documents to browse archived records.',
                        'Select the appropriate submission page if you need to submit a document.',
                        'Open Reports if your role has report access.',
                        'Use the account menu to manage your session and log out.',
                    ]} />
                </ManualSection>

                {/* 04 ROLES */}
                <ManualSection
                    id="roles"
                    number="04"
                    label="Account permissions"
                    title="User Roles and Responsibilities"
                    description="DOCUARCH uses three roles to separate responsibilities and system access."
                >
                    <div className="grid gap-4">
                        <RoleCard
                            color="blue"
                            icon="🛡️"
                            title="Administrator"
                            subtitle="System management and supervision"
                            description="The administrator oversees the system and manages user accounts."
                            permissions={[
                                'Access the dashboard.',
                                'View archived documents.',
                                'Archive official documents.',
                                'Access reports and summaries.',
                                'Review, approve, and reject document submissions.',
                                'Create, edit, and manage user accounts.',
                            ]}
                        />

                        <RoleCard
                            color="cyan"
                            icon="👨‍💼"
                            title="Personnel"
                            subtitle="Document archiving and office operations"
                            description="Personnel members help maintain the institutional document archive."
                            permissions={[
                                'Access the dashboard.',
                                'View archived documents.',
                                'Archive official documents.',
                                'Access reports and summaries.',
                                'Review, approve, and reject document submissions.',
                            ]}
                        />

                        <RoleCard
                            color="violet"
                            icon="👤"
                            title="Requester"
                            subtitle="Document submission and record access"
                            description="Requesters can submit documents for review and browse archived document records."
                            permissions={[
                                'Access the dashboard.',
                                'Browse archived documents.',
                                'Submit documents for review.',
                                'View their own submission records and statuses.',
                            ]}
                            restrictions={[
                                'Cannot archive official documents.',
                                'Cannot approve or reject submissions.',
                                'Cannot manage user accounts.',
                                'Cannot access administrative reports.',
                            ]}
                        />
                    </div>

                    <InfoBox title="Important" type="info">
                        The navigation menu and available actions depend on the
                        permissions assigned to your account. Some sections may not
                        appear for every user.
                    </InfoBox>
                </ManualSection>

                {/* 05 DOCUMENTS */}
                <ManualSection
                    id="documents"
                    number="05"
                    label="Archive and retrieval"
                    title="Document Management"
                    description="Learn how archived documents are organized and how to find records."
                >
                    <h3 className="font-bold text-slate-800">
                        Browsing archived documents
                    </h3>
                    <StepList items={[
                        'Open the Documents section from the navigation menu.',
                        'Browse the available document records.',
                        'Use the search field to locate a document.',
                        'Apply available filters to narrow your results.',
                        'Select a record to view its document information.',
                        'Open its attachment when available and authorized.',
                    ]} />

                    <div className="my-5 border-t border-slate-100" />

                    <h3 className="font-bold text-slate-800">
                        Archiving a new document
                    </h3>

                    {canArchive ? (
                        <>
                            <p>
                                As a {isAdmin ? 'Administrator' : 'Personnel member'},
                                you can archive official documents directly.
                            </p>
                            <StepList items={[
                                'Open the Documents section.',
                                'Select Archive Document.',
                                'Choose the appropriate document category.',
                                'Enter the required document information.',
                                'Attach the corresponding file when needed.',
                                'Review the information for accuracy.',
                                'Submit the form to save the document in the archive.',
                            ]} />
                        </>
                    ) : (
                        <InfoBox title="Requester access" type="info">
                            Requesters cannot directly archive official documents.
                            If you need to add a document to the archive, use the
                            Submit Document feature so authorized personnel can review it.
                        </InfoBox>
                    )}

                    <div className="my-5 border-t border-slate-100" />

                    <h3 className="font-bold text-slate-800">
                        Automatic document numbering
                    </h3>
                    <p>
                        DOCUARCH assigns document numbers based on the document
                        category and year.
                    </p>

                    <div className="grid gap-3 sm:grid-cols-3">
                        <NumberCard
                            code="LTR"
                            name="Letters"
                            example="LTR-2026-0001"
                        />
                        <NumberCard
                            code="CLR"
                            name="Clearance Forms"
                            example="CLR-2026-0001"
                        />
                        <NumberCard
                            code="RPT"
                            name="Reports"
                            example="RPT-2026-0001"
                        />
                    </div>

                    <InfoBox title="Remember" type="tip">
                        Document numbers are generated by the system. Always
                        double-check the document information before saving it.
                    </InfoBox>
                </ManualSection>

                {/* 06 SUBMISSIONS */}
                <ManualSection
                    id="submissions"
                    number="06"
                    label="Submission and review"
                    title="Document Submissions"
                    description="Understand how documents are submitted and reviewed before archiving."
                >
                    <p>
                        The submission feature allows requesters to send documents
                        to authorized system personnel for evaluation before the
                        documents become part of the official archive.
                    </p>

                    <h3 className="pt-2 font-bold text-slate-800">
                        For Requesters: submitting a document
                    </h3>
                    <StepList items={[
                        'Open My Submissions or Submit Document.',
                        'Select the option to create a new submission.',
                        'Enter the required document information.',
                        'Attach the file you want to submit.',
                        'Review the information and attachment.',
                        'Submit the document for review.',
                        'Open My Submissions to monitor its status.',
                    ]} />

                    <h3 className="pt-3 font-bold text-slate-800">
                        Submission statuses
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-3">
                        <StatusCard
                            status="Pending"
                            description="The submission is waiting for review."
                            color="amber"
                        />
                        <StatusCard
                            status="Approved"
                            description="The submission has been accepted by an authorized reviewer."
                            color="green"
                        />
                        <StatusCard
                            status="Rejected"
                            description="The submission was not accepted."
                            color="red"
                        />
                    </div>

                    {canReview ? (
                        <>
                            <h3 className="pt-3 font-bold text-slate-800">
                                For Admin and Personnel: reviewing submissions
                            </h3>
                            <StepList items={[
                                'Open Review Submissions.',
                                'Select a submission that needs review.',
                                'Examine the submitted information and attachment.',
                                'Decide whether the submission should be approved or rejected.',
                                'Use the appropriate review action.',
                                'Check the updated submission status.',
                            ]} />
                        </>
                    ) : (
                        <InfoBox title="For requesters" type="info">
                            You can monitor your submitted documents through
                            My Submissions. Wait for an authorized reviewer to
                            process your submission.
                        </InfoBox>
                    )}

                    <InfoBox title="Submission reminder" type="tip">
                        Make sure that the document information is complete and
                        the correct attachment is uploaded before submitting.
                    </InfoBox>
                </ManualSection>

                {/* 07 REPORTS */}
                <ManualSection
                    id="reports"
                    number="07"
                    label="Records overview"
                    title="Reports and Summaries"
                    description="Review summarized information about archived documents."
                >
                    {canArchive ? (
                        <>
                            <p>
                                The Reports section provides authorized users with
                                an overview of archived document records.
                            </p>
                            <StepList items={[
                                'Open Reports from the navigation menu.',
                                'Review the available report information.',
                                'Use the available filters to narrow the records.',
                                'Examine the document summaries and results.',
                            ]} />
                            <InfoBox title="Access restriction" type="info">
                                Reports are available to Administrators and Personnel.
                                Requesters do not have access to this section.
                            </InfoBox>
                        </>
                    ) : (
                        <InfoBox title="Reports are restricted" type="warning">
                            The Reports section is intended for Administrators
                            and Personnel. It is not available to Requester accounts.
                        </InfoBox>
                    )}
                </ManualSection>

                {/* 08 USERS */}
                <ManualSection
                    id="users"
                    number="08"
                    label="Account administration"
                    title="User Management"
                    description="Instructions for managing registered system accounts."
                >
                    {isAdmin ? (
                        <>
                            <p>
                                As an Administrator, you can manage the accounts
                                registered in DOCUARCH.
                            </p>
                            <StepList items={[
                                'Open User Management from the navigation menu.',
                                'Review the list of registered users.',
                                'Select Create User to add an account.',
                                'Enter the required account details and assign the appropriate role.',
                                'Use Edit when an account needs updating.',
                                'Review changes carefully before saving.',
                            ]} />
                            <InfoBox title="Administrator responsibility" type="warning">
                                Assign roles carefully. Each role provides different
                                permissions within the system.
                            </InfoBox>
                        </>
                    ) : (
                        <InfoBox title="Administrator-only feature" type="info">
                            User Management is available only to Administrator accounts.
                            Personnel and Requesters cannot create or manage other accounts.
                        </InfoBox>
                    )}
                </ManualSection>

                {/* 09 SECURITY */}
                <ManualSection
                    id="security"
                    number="09"
                    label="Responsible system usage"
                    title="Security and Privacy"
                    description="Follow these practices to help protect accounts and archived records."
                >
                    <div className="grid gap-3 sm:grid-cols-2">
                        <FeatureCard
                            icon="🔑"
                            title="Protect Your Password"
                            description="Never share your password or account credentials."
                        />
                        <FeatureCard
                            icon="🔒"
                            title="Respect Permissions"
                            description="Only access documents and functions authorized for your role."
                        />
                        <FeatureCard
                            icon="📎"
                            title="Check Attachments"
                            description="Review uploaded files before submitting or archiving."
                        />
                        <FeatureCard
                            icon="🚪"
                            title="Log Out"
                            description="End your session when you finish using the system, especially on shared devices."
                        />
                    </div>

                    <h3 className="pt-3 font-bold text-slate-800">
                        Good practices for document handling
                    </h3>
                    <ul className="list-disc space-y-2 pl-5">
                        <li>Provide accurate document information.</li>
                        <li>Use the correct document category.</li>
                        <li>Do not upload unrelated or unauthorized files.</li>
                        <li>Keep sensitive institutional information confidential.</li>
                        <li>Report unusual system behavior to the administrator.</li>
                    </ul>
                </ManualSection>

                {/* 10 TROUBLESHOOTING */}
                <ManualSection
                    id="troubleshooting"
                    number="10"
                    label="Help and support"
                    title="Frequently Asked Questions"
                    description="Common questions and basic solutions when using DOCUARCH."
                >
                    <FAQ
                        question="I cannot log in. What should I do?"
                        answer="Check your email address and password. Make sure you are using the correct registered account. If the problem continues, contact the system administrator."
                    />
                    <FAQ
                        question="Why can't I see certain navigation options?"
                        answer="DOCUARCH displays features based on your assigned role. Some functions are available only to Administrators or Personnel."
                    />
                    <FAQ
                        question="Why can't I archive a document?"
                        answer="Only Administrator and Personnel accounts can directly archive official documents. Requesters should use Submit Document."
                    />
                    <FAQ
                        question="What does Pending mean?"
                        answer="Pending means your submitted document is waiting for an authorized reviewer to process it."
                    />
                    <FAQ
                        question="Why can't I open an attachment?"
                        answer="The document may not have an attachment, or the file may be unavailable. Check your access and contact the administrator or personnel if the issue continues."
                    />
                    <FAQ
                        question="What should I do if I submit the wrong file?"
                        answer="Contact the authorized reviewer or system administrator and explain the issue so they can advise you on the next step."
                    />
                    <FAQ
                        question="Who should I contact if I encounter a system problem?"
                        answer="Contact your DOCUARCH system administrator and provide a clear explanation of the issue."
                    />
                </ManualSection>

                {/* CLOSING */}
                <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 to-blue-700 p-7 text-center text-white shadow-xl sm:p-10">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl">
                        ✓
                    </div>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                        End of User Guide
                    </p>
                    <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                        You're Ready to Use DOCUARCH!
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-blue-100">
                        You now have an overview of the system, its features,
                        and your responsibilities. Use this guide whenever
                        you need help navigating DOCUARCH.
                    </p>

                    <Link
                        href="/dashboard"
                        className="mt-7 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-900 transition hover:bg-blue-50"
                    >
                        Return to Dashboard →
                    </Link>
                </section>

                <footer className="pb-4 text-center text-xs text-slate-400">
                    DOCUARCH · Document Archiving System · User Guide Version 1.0
                </footer>
            </div>
        </AppLayout>
    );
}

function ManualSection({ id, number, label, title, description, children }) {
    return (
        <section
            id={id}
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
            <div className="mb-6 flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-black text-white shadow-md shadow-blue-200">
                    {number}
                </span>

                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
                        {label}
                    </p>
                    <h2 className="mt-1 text-xl font-black text-slate-800 sm:text-2xl">
                        {title}
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                        {description}
                    </p>
                </div>
            </div>

            <div className="space-y-4 text-sm leading-7 text-slate-600">
                {children}
            </div>

            <div className="mt-7 border-t border-slate-100 pt-4 text-right">
                <a
                    href="#contents"
                    className="text-xs font-bold text-blue-600 transition hover:text-blue-800"
                >
                    ↑ Back to Contents
                </a>
            </div>
        </section>
    );
}

function FeatureCard({ icon, title, description }) {
    return (
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50/50">
            <span className="text-2xl">{icon}</span>
            <h3 className="mt-3 font-bold text-slate-800">{title}</h3>
            <p className="mt-1 text-xs leading-6 text-slate-500">{description}</p>
        </div>
    );
}

function InfoBox({ title, type = 'info', children }) {
    const styles = {
        info: 'border-blue-200 bg-blue-50 text-blue-900',
        tip: 'border-emerald-200 bg-emerald-50 text-emerald-900',
        warning: 'border-amber-200 bg-amber-50 text-amber-900',
    };

    const labels = {
        info: 'INFORMATION',
        tip: 'HELPFUL TIP',
        warning: 'IMPORTANT REMINDER',
    };

    return (
        <div className={`rounded-xl border p-4 ${styles[type]}`}>
            <p className="mb-1 text-[10px] font-black uppercase tracking-widest">
                {labels[type]} · {title}
            </p>
            <div className="text-sm leading-6">{children}</div>
        </div>
    );
}

function StepList({ items }) {
    return (
        <ol className="space-y-3">
            {items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-black text-blue-700">
                        {index + 1}
                    </span>
                    <span className="pt-0.5 leading-6">{item}</span>
                </li>
            ))}
        </ol>
    );
}

function RoleCard({
    color,
    icon,
    title,
    subtitle,
    description,
    permissions,
    restrictions = [],
}) {
    const colors = {
        blue: 'border-blue-200 bg-blue-50 text-blue-800',
        cyan: 'border-cyan-200 bg-cyan-50 text-cyan-800',
        violet: 'border-violet-200 bg-violet-50 text-violet-800',
    };

    return (
        <div className="overflow-hidden rounded-xl border border-slate-200">
            <div className={`flex items-center gap-3 border-b p-4 ${colors[color]}`}>
                <span className="text-2xl">{icon}</span>
                <div>
                    <h3 className="font-black">{title}</h3>
                    <p className="text-xs opacity-80">{subtitle}</p>
                </div>
            </div>

            <div className="p-4">
                <p className="mb-3 text-sm text-slate-600">{description}</p>

                <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">
                    Available permissions
                </p>
                <ul className="space-y-2">
                    {permissions.map((item, index) => (
                        <li key={index} className="flex gap-2 text-sm text-slate-600">
                            <span className="font-bold text-emerald-600">✓</span>
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>

                {restrictions.length > 0 && (
                    <div className="mt-4 border-t border-slate-100 pt-3">
                        <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">
                            Restricted actions
                        </p>
                        <ul className="space-y-2">
                            {restrictions.map((item, index) => (
                                <li key={index} className="flex gap-2 text-sm text-slate-600">
                                    <span className="font-bold text-red-500">×</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

function NumberCard({ code, name, example }) {
    return (
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
            <span className="inline-flex rounded-lg bg-blue-600 px-3 py-1 text-xs font-black text-white">
                {code}
            </span>
            <h4 className="mt-3 font-bold text-slate-800">{name}</h4>
            <p className="mt-1 break-all font-mono text-xs text-blue-700">{example}</p>
        </div>
    );
}

function StatusCard({ status, description, color }) {
    const styles = {
        amber: 'bg-amber-100 text-amber-800 border-amber-200',
        green: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        red: 'bg-red-100 text-red-800 border-red-200',
    };

    return (
        <div className="rounded-xl border border-slate-200 p-4">
            <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${styles[color]}`}>
                {status}
            </span>
            <p className="mt-3 text-xs leading-6 text-slate-500">{description}</p>
        </div>
    );
}

function FAQ({ question, answer }) {
    return (
        <details className="group rounded-xl border border-slate-200 bg-slate-50 p-4 open:border-blue-200 open:bg-blue-50/50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-800">
                <span>{question}</span>
                <span className="shrink-0 text-lg text-blue-600 transition group-open:rotate-45">
                    +
                </span>
            </summary>
            <p className="mt-3 border-t border-slate-200 pt-3 text-sm leading-7 text-slate-600">
                {answer}
            </p>
        </details>
    );
}
