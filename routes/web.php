
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DocumentSubmissionController;
use Inertia\Inertia;

// Homepage
Route::get('/', function () {
    return redirect()->route('login');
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
    Route::get('/manual', function () {
    return Inertia::render('Manual');
})->name('manual');

    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    // All roles can view documents
    Route::get('/documents', [DocumentController::class, 'index'])
        ->name('documents.index');

    Route::get('/documents/{document}/attachment', [DocumentController::class, 'attachment'])
        ->name('documents.attachment');
        Route::middleware('role:admin,personnel')->group(function () {
    Route::get('/documents/create', [DocumentController::class, 'create'])
        ->name('documents.create');
        Route::post('/documents', [DocumentController::class, 'store'])
    ->name('documents.store');
});

    Route::get('/documents/{document}', [DocumentController::class, 'show'])
        ->name('documents.show');
        // Requester: submit and view their own documents
Route::middleware('role:requester')->group(function () {
    Route::get('/submissions', [DocumentSubmissionController::class, 'index'])
        ->name('submissions.index');

    Route::get('/submissions/create', [DocumentSubmissionController::class, 'create'])
        ->name('submissions.create');

    Route::post('/submissions', [DocumentSubmissionController::class, 'store'])
        ->name('submissions.store');
});

Route::get('/submissions/{submission}/attachment', [DocumentSubmissionController::class, 'attachment'])
    ->name('submissions.attachment');
    // Admin and Personnel
    
Route::middleware('role:admin,personnel')->group(function () {

    Route::get('/reports', [ReportController::class, 'index'])
        ->name('reports.index');

    // Review requester submissions
    Route::get('/submissions/review', [DocumentSubmissionController::class, 'reviewIndex'])
        ->name('submissions.review');

    Route::post('/submissions/{submission}/approve', [DocumentSubmissionController::class, 'approve'])
        ->name('submissions.approve');

    Route::post('/submissions/{submission}/reject', [DocumentSubmissionController::class, 'reject'])
        ->name('submissions.reject');
});


    // Admin only
    Route::middleware('role:admin')->group(function () {

        Route::get('/documents/{document}/edit', [DocumentController::class, 'edit'])
            ->name('documents.edit');

        Route::put('/documents/{document}', [DocumentController::class, 'update'])
            ->name('documents.update');

        Route::delete('/documents/{document}', [DocumentController::class, 'destroy'])
            ->name('documents.destroy');

        Route::resource('/users', UserController::class)->except(['show']);
    });
});
