<?php

namespace App\Http\Controllers;

use App\Models\Document;
use App\Models\ArchiveLog;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $counts = [
            'all' => Document::count(),
            'letter' => Document::where('document_type', 'letter')->count(),
            'clearance' => Document::where('document_type', 'clearance')->count(),
            'report' => Document::where('document_type', 'report')->count(),
        ];

        $recentDocuments = Document::latest()->take(6)->get();
        $recentLogs = ArchiveLog::with(['document', 'user'])
            ->latest()
            ->take(8)
            ->get();

        return Inertia::render('Dashboard', [
            'counts' => $counts,
            'recentDocuments' => $recentDocuments,
            'recentLogs' => $recentLogs,
        ]);
    }
}
