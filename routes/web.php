
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\UserController;

Route::get('/', function () {
    return redirect()->route('login');
});
// Public pages: guests only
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

    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    // Admin and Personnel: access archived documents
Route::middleware('role:admin,personnel')->group(function () {

    Route::get('/documents', [DocumentController::class, 'index'])
    ->name('documents.index');

Route::get('/documents/create', [DocumentController::class, 'create'])
    ->name('documents.create');

Route::get('/documents/{document}/attachment', [DocumentController::class, 'attachment'])
    ->name('documents.attachment');

Route::get('/documents/{document}', [DocumentController::class, 'show'])
    ->name('documents.show');
    });
    // Admin and Personnel
    Route::middleware('role:admin,personnel')->group(function () {
        Route::get('/documents/{document}/attachment', [DocumentController::class, 'attachment'])
    ->name('documents.attachment');

Route::get('/documents/{document}', [DocumentController::class, 'show'])
    ->name('documents.show');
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
