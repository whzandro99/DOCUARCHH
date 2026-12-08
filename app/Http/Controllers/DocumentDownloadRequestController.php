<?php

namespace App\Http\Controllers;

use App\Models\Document;
use App\Models\DocumentDownloadRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DocumentDownloadRequestController extends Controller
{
    // Requesters submit a download permission request.
    public function store(Request $request, Document $document)
    {
        abort_unless($request->user()->role === 'requester', 403);

        $existingPending = DocumentDownloadRequest::where('document_id', $document->id)
            ->where('requester_id', $request->user()->id)
            ->where('status', 'pending')
            ->exists();

        if ($existingPending) {
            return back()->with('success', 'You already have a pending download request for this document.');
        }

        $existingApproved = DocumentDownloadRequest::where('document_id', $document->id)
            ->where('requester_id', $request->user()->id)
            ->where('status', 'approved')
            ->exists();

        if ($existingApproved) {
            return back()->with('success', 'Your download request for this document has already been approved.');
        }

        DocumentDownloadRequest::create([
            'document_id' => $document->id,
            'requester_id' => $request->user()->id,
            'status' => 'pending',
        ]);

        return back()->with('success', 'Your download permission request has been submitted.');
    }

    // Admin and Personnel view all download requests.
    public function index()
    {
        $requests = DocumentDownloadRequest::with([
            'document',
            'requester',
            'reviewer',
        ])
            ->latest()
            ->paginate(15);

        return Inertia::render('DownloadRequests/Index', [
            'requests' => $requests,
        ]);
    }

    // Requester views their own download requests.
    public function myRequests(Request $request)
    {
        $requests = DocumentDownloadRequest::with('document', 'reviewer')
            ->where('requester_id', $request->user()->id)
            ->latest()
            ->paginate(15);

        return Inertia::render('DownloadRequests/MyRequests', [
            'requests' => $requests,
        ]);
    }

    // Admin or Personnel approves a request.
    public function approve(Request $request, DocumentDownloadRequest $downloadRequest)
    {
        abort_unless(
            in_array($request->user()->role, ['admin', 'personnel'], true),
            403
        );

        abort_unless($downloadRequest->status === 'pending', 422);

        DB::transaction(function () use ($request, $downloadRequest) {
            $downloadRequest->update([
                'status' => 'approved',
                'reviewed_by' => $request->user()->id,
                'reviewed_at' => now(),
                'review_notes' => null,
            ]);
        });

        return back()->with('success', 'Download request approved successfully.');
    }

    // Admin or Personnel rejects a request.
    public function reject(Request $request, DocumentDownloadRequest $downloadRequest)
    {
        abort_unless(
            in_array($request->user()->role, ['admin', 'personnel'], true),
            403
        );

        abort_unless($downloadRequest->status === 'pending', 422);

        $data = $request->validate([
            'review_notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $downloadRequest->update([
            'status' => 'rejected',
            'reviewed_by' => $request->user()->id,
            'reviewed_at' => now(),
            'review_notes' => $data['review_notes'] ?? null,
        ]);

        return back()->with('success', 'Download request rejected.');
    }
}
