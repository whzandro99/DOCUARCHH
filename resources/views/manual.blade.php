
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>User Manual | DOCUARCH</title>
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">

    <style>
        .manual-page {
            min-height: 100vh;
            padding: 30px 16px;
            background: #f4f6fa;
        }

        .manual-container {
            max-width: 900px;
            margin: auto;
        }

        .manual-header, .manual-section {
            background: white;
            padding: 24px;
            border-radius: 12px;
            margin-bottom: 18px;
            box-shadow: 0 2px 8px rgba(0,0,0,.05);
        }

        .manual-section h2 {
            margin-bottom: 12px;
            color: #1e293b;
        }

        .manual-section li {
            margin: 9px 0;
            line-height: 1.6;
        }

        .manual-role {
            display: inline-block;
            padding: 6px 12px;
            background: #e0e7ff;
            color: #3730a3;
            border-radius: 20px;
            text-transform: capitalize;
            font-weight: bold;
        }

        .manual-actions {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
        }

        @media (max-width: 600px) {
            .manual-header, .manual-section {
                padding: 18px;
            }
        }
    </style>
</head>

<body>
<div class="manual-page">
    <div class="manual-container">

        <div class="manual-header">
            <h1>DOCUARCH User Manual</h1>
            <p>Document Archiving System</p>

            <p>
                Welcome, <strong>{{ Auth::user()->name }}</strong>!
            </p>

            <p>Your assigned role:
                <span class="manual-role">
                    {{ Auth::user()->role }}
                </span>
            </p>

            <p>
                This guide will help you understand how to use
                the DOCUARCH system and its available features.
            </p>
        </div>

        <div class="manual-section">
            <h2>1. About DOCUARCH</h2>
            <p>
                DOCUARCH is a centralized Document Archiving System
                designed to organize, preserve, and provide access
                to institutional documents.
            </p>
        </div>

        <div class="manual-section">
            <h2>2. Dashboard</h2>
            <p>
                The Dashboard is the main page of the system.
                It provides an overview of document records and
                available system information.
            </p>
        </div>

        <div class="manual-section">
            <h2>3. Viewing Documents</h2>
            <ol>
                <li>Open the Documents section from the navigation menu.</li>
                <li>Browse the available archived document records.</li>
                <li>Use the search or filter options to find a document.</li>
                <li>Select a document to view its details.</li>
                <li>Open an attachment if you are authorized to access it.</li>
            </ol>
        </div>

        @if(in_array(Auth::user()->role, ['admin', 'personnel']))
            <div class="manual-section">
                <h2>4. Archiving Documents</h2>
                <ol>
                    <li>Open the Documents section.</li>
                    <li>Select the option to archive a document.</li>
                    <li>Enter the required document information.</li>
                    <li>Attach a file if necessary.</li>
                    <li>Review the information before submitting.</li>
                    <li>Save the document to the archive.</li>
                </ol>
            </div>

            <div class="manual-section">
                <h2>5. Reports</h2>
                <ol>
                    <li>Open the Reports section.</li>
                    <li>Select the available document filters.</li>
                    <li>Review the generated document summary.</li>
                    <li>Use the print report option when needed.</li>
                </ol>
            </div>
        @endif

        @if(Auth::user()->role === 'admin')
            <div class="manual-section">
                <h2>6. User Management</h2>
                <ol>
                    <li>Open User Management.</li>
                    <li>View the registered system users.</li>
                    <li>Create or edit user accounts when necessary.</li>
                    <li>Assign the appropriate user roles.</li>
                    <li>Remove accounts only when authorized.</li>
                </ol>
            </div>
        @endif

        <div class="manual-section">
            <h2>7. User Roles and Permissions</h2>

            <h3>Administrator</h3>
            <p>
                Manages user accounts and has access to the
                system's administrative and document archiving features.
            </p>

            <h3>Personnel</h3>
            <p>
                Archives documents, views document records,
                and accesses reports.
            </p>

            <h3>Requester</h3>
            <p>
                Views permitted archived documents and their
                available details. Requesters cannot archive,
                edit, or delete documents, or access reports.
            </p>
        </div>

        <div class="manual-section">
            <h2>8. Important Reminders</h2>
            <ul>
                <li>Keep your account password confidential.</li>
                <li>Only access documents you are authorized to view.</li>
                <li>Check document information before archiving.</li>
                <li>Log out after using the system.</li>
            </ul>
        </div>

        <div class="manual-header">
            <h2>You're Ready to Use DOCUARCH!</h2>
            <p>
                Please review the instructions before proceeding
                to the system dashboard.
            </p>

            <div class="manual-actions">
                <a href="{{ route('dashboard') }}" class="btn primary">
                    Continue to Dashboard
                </a>

                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button type="submit" class="btn">
                        Logout
                    </button>
                </form>
            </div>
        </div>

    </div>
</div>
</body>
</html>
