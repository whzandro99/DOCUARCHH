<?php

namespace App\Http\Controllers;

use App\Models\ArchiveLog;
use App\Models\Document;
use App\Models\DocumentPrintRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DocumentPrintRequestController extends Controller
{
    // Request permission to print a document.
    public function store(Request $request, Document $document)
    {
        $user = $request->user();

        abort_unless($user->role === 'requester', 403);

        $existingRequest = DocumentPrintRequest::where('document_id', $document->id)
            ->where('requester_id', $user->id)
            ->latest()
            ->first();

        if ($existingRequest && in_array($existingRequest->status, ['pending', 'approved'], true)) {
            return back()->with('success', 'You already have an active print request for this document.');
        }

        $printRequest = DocumentPrintRequest::create([
            'document_id' => $document->id,
            'requester_id' => $user->id,
            'status' => 'pending',
        ]);

        ArchiveLog::create([
            'document_id' => $document->id,
            'user_id' => $user->id,
            'action' => 'Print Permission Requested',
            'details' => 'Requester submitted a print permission request.',
        ]);

        return back()->with('success', 'Print permission request submitted successfully.');
    }

    // Admin and Personnel can view all print requests.
    public function index()
    {
        abort_unless(
            in_array(auth()->user()->role, ['admin', 'personnel'], true),
            403
        );

        $requests = DocumentPrintRequest::with([
            'document',
            'requester',
            'reviewer',
        ])
            ->latest()
            ->paginate(15);

        return Inertia::render('PrintRequests/Index', [
            'requests' => $requests,
        ]);
    }

    // Requesters can view their own print requests.
    public function myRequests()
    {
        $user = auth()->user();

        abort_unless($user->role === 'requester', 403);

        $requests = DocumentPrintRequest::with([
            'document',
            'reviewer',
        ])
            ->where('requester_id', $user->id)
            ->latest()
            ->paginate(15);

        return Inertia::render('PrintRequests/MyRequests', [
            'requests' => $requests,
        ]);
    }

    // Admin and Personnel approve a pending request.
    public function approve(DocumentPrintRequest $printRequest)
    {
        $user = auth()->user();

        abort_unless(
            in_array($user->role, ['admin', 'personnel'], true),
            403
        );

        abort_unless($printRequest->status === 'pending', 403);

        $printRequest->update([
            'status' => 'approved',
            'reviewed_by' => $user->id,
            'reviewed_at' => now(),
            'review_notes' => null,
        ]);

        ArchiveLog::create([
            'document_id' => $printRequest->document_id,
            'user_id' => $user->id,
            'action' => 'Print Permission Approved',
            'details' => 'Print permission request approved for ' . $printRequest->requester->name . '.',
        ]);

        return back()->with('success', 'Print permission approved successfully.');
    }

    // Admin and Personnel reject a pending request.
    public function reject(Request $request, DocumentPrintRequest $printRequest)
    {
        $user = $request->user();

        abort_unless(
            in_array($user->role, ['admin', 'personnel'], true),
            403
        );

        abort_unless($printRequest->status === 'pending', 403);

        $data = $request->validate([
            'review_notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $printRequest->update([
            'status' => 'rejected',
            'reviewed_by' => $user->id,
            'reviewed_at' => now(),
            'review_notes' => $data['review_notes'] ?? null,
        ]);

        ArchiveLog::create([
            'document_id' => $printRequest->document_id,
            'user_id' => $user->id,
            'action' => 'Print Permission Rejected',
            'details' => 'Print permission request rejected for ' . $printRequest->requester->name . '.',
        ]);

        return back()->with('success', 'Print permission rejected.');
    }
}
