
<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DocumentSubmissionController;
use App\Http\Controllers\DocumentDownloadRequestController;
use App\Http\Controllers\DocumentPrintRequestController;

// Homepage
Route::get('/', function () {
    return Inertia::render('Landing');
});

// Public pages
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login'])->name('login.post');

    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register', [AuthController::class, 'register'])->name('register.post');
});

// Logout
Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

// Authenticated pages
Route::middleware('auth')->group(function () {

    // User Manual
    Route::get('/manual', function () {
        return Inertia::render('Manual');
    })->name('manual');

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    // ==========================================
    // DOCUMENT MANAGEMENT
    // ==========================================

    // All authenticated roles can view archived documents
    Route::get('/documents', [DocumentController::class, 'index'])
        ->name('documents.index');

    // Admin and Personnel can create/archive documents
    // Keep this route before dynamic document routes
    Route::middleware('role:admin,personnel')->group(function () {

        Route::get('/documents/create', [DocumentController::class, 'create'])
            ->name('documents.create');

        Route::post('/documents', [DocumentController::class, 'store'])
            ->name('documents.store');
    });

    // Document attachment preview
    Route::get('/documents/{document}/attachment', [DocumentController::class, 'attachment'])
        ->name('documents.attachment');

    // Protected original file download
    Route::get('/documents/{document}/download', [DocumentController::class, 'download'])
        ->name('documents.download');

    // View individual document
    Route::get('/documents/{document}', [DocumentController::class, 'show'])
        ->whereNumber('document')
        ->name('documents.show');

    // Admin-only document editing and deletion
    Route::middleware('role:admin')->group(function () {

        Route::get('/documents/{document}/edit', [DocumentController::class, 'edit'])
            ->name('documents.edit');

        Route::put('/documents/{document}', [DocumentController::class, 'update'])
            ->name('documents.update');

        Route::delete('/documents/{document}', [DocumentController::class, 'destroy'])
            ->name('documents.destroy');
    });

    // ==========================================
    // REQUESTER FUNCTIONS
    // ==========================================

    Route::middleware('role:requester')->group(function () {

        // Submissions
        Route::get('/submissions', [DocumentSubmissionController::class, 'index'])
            ->name('submissions.index');

        Route::get('/submissions/create', [DocumentSubmissionController::class, 'create'])
            ->name('submissions.create');

        Route::post('/submissions', [DocumentSubmissionController::class, 'store'])
            ->name('submissions.store');

        // Download requests
        Route::post('/documents/{document}/download-request', [
            DocumentDownloadRequestController::class,
            'store'
        ])->name('download-requests.store');

        Route::get('/my-download-requests', [
            DocumentDownloadRequestController::class,
            'myRequests'
        ])->name('download-requests.mine');

        // Print requests
        Route::post('/documents/{document}/print-request', [
            DocumentPrintRequestController::class,
            'store'
        ])->name('print-requests.store');

        Route::get('/my-print-requests', [
            DocumentPrintRequestController::class,
            'myRequests'
        ])->name('print-requests.mine');
    });

    // Submission attachment
    Route::get('/submissions/{submission}/attachment', [
        DocumentSubmissionController::class,
        'attachment'
    ])->name('submissions.attachment');

    // ==========================================
    // ADMIN AND PERSONNEL FUNCTIONS
    // ==========================================

    Route::middleware('role:admin,personnel')->group(function () {

        // Reports
        Route::get('/reports', [ReportController::class, 'index'])
            ->name('reports.index');

        // Review submissions
        Route::get('/submissions/review', [
            DocumentSubmissionController::class,
            'reviewIndex'
        ])->name('submissions.review');

        Route::post('/submissions/{submission}/approve', [
            DocumentSubmissionController::class,
            'approve'
        ])->name('submissions.approve');

        Route::post('/submissions/{submission}/reject', [
            DocumentSubmissionController::class,
            'reject'
        ])->name('submissions.reject');

        // Manage download requests
        Route::get('/download-requests', [
            DocumentDownloadRequestController::class,
            'index'
        ])->name('download-requests.index');

        Route::post('/download-requests/{downloadRequest}/approve', [
            DocumentDownloadRequestController::class,
            'approve'
        ])->name('download-requests.approve');

        Route::post('/download-requests/{downloadRequest}/reject', [
            DocumentDownloadRequestController::class,
            'reject'
        ])->name('download-requests.reject');

        // Manage print requests
        Route::get('/print-requests', [
            DocumentPrintRequestController::class,
            'index'
        ])->name('print-requests.index');

        Route::post('/print-requests/{printRequest}/approve', [
            DocumentPrintRequestController::class,
            'approve'
        ])->name('print-requests.approve');

        Route::post('/print-requests/{printRequest}/reject', [
            DocumentPrintRequestController::class,
            'reject'
        ])->name('print-requests.reject');
    });

    // ==========================================
    // ADMIN-ONLY FUNCTIONS
    // ==========================================

    Route::middleware('role:admin')->group(function () {

        Route::resource('/users', UserController::class)
            ->except(['show']);
    });
});
