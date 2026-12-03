<?php

namespace App\Http\Controllers;

use App\Models\Document;
use App\Models\DocumentSubmission;
use App\Models\ArchiveLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class DocumentSubmissionController extends Controller
{
    private const TYPES = ['letter', 'clearance', 'report'];

    // Requester: view their own submissions
    public function index(Request $request)
    {
        $submissions = DocumentSubmission::where('user_id', $request->user()->id)
            ->latest()
            ->paginate(10);

        return Inertia::render('Submissions/Index', [
            'submissions' => $submissions,
        ]);
    }

    // Requester: submission form
    public function create()
    {
        return Inertia::render('Submissions/Create');
    }

    // Requester: upload a document for review
    public function store(Request $request)
    {
        abort_unless($request->user()->role === 'requester', 403);

        $data = $request->validate([
            'document_type' => ['required', Rule::in(self::TYPES)],
            'title' => ['required', 'string', 'max:200'],
            'sender' => ['required', 'string', 'max:150'],
            'recipient' => ['nullable', 'string', 'max:150'],
            'document_date' => ['required', 'date'],
            'office' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:2000'],
            'attachment' => [
                'required',
                'file',
                'mimes:pdf,doc,docx,jpg,jpeg,png',
                'max:10240',
            ],
        ]);

        $data['user_id'] = $request->user()->id;

        $data['file_path'] = $request->file('attachment')
            ->store('submissions', 'local');

        unset($data['attachment']);

        DocumentSubmission::create($data);

        return redirect()->route('submissions.index')
            ->with('success', 'Document submitted successfully. Awaiting review.');
    }

    // Admin/Personnel: view all submissions
    public function reviewIndex(Request $request)
    {
        abort_unless(
            in_array($request->user()->role, ['admin', 'personnel'], true),
            403
        );

        $submissions = DocumentSubmission::with(['requester', 'reviewer'])
            ->latest()
            ->paginate(10);

        return Inertia::render('Submissions/Review', [
            'submissions' => $submissions,
        ]);
    }

    // Admin/Personnel: approve and archive
    public function approve(Request $request, DocumentSubmission $submission)
    {
        abort_unless(
            in_array($request->user()->role, ['admin', 'personnel'], true),
            403
        );

        DB::transaction(function () use ($request, $submission) {
            $submission = DocumentSubmission::whereKey($submission->id)
                ->lockForUpdate()
                ->firstOrFail();

            abort_unless($submission->status === 'pending', 403);

            $year = now()->year;

            $prefixes = [
                'letter' => 'LTR',
                'clearance' => 'CLR',
                'report' => 'RPT',
            ];

            $last = Document::where('document_type', $submission->document_type)
                ->where('year', $year)
                ->lockForUpdate()
                ->max('sequence_number');

            $sequence = ((int) $last) + 1;

            $document = Document::create([
                'document_type' => $submission->document_type,
                'year' => $year,
                'sequence_number' => $sequence,
                'document_number' => $prefixes[$submission->document_type]
                    . '-' . $year . '-'
                    . str_pad((string) $sequence, 4, '0', STR_PAD_LEFT),
                'title' => $submission->title,
                'sender' => $submission->sender,
                'recipient' => $submission->recipient,
                'document_date' => $submission->document_date,
                'office' => $submission->office,
                'description' => $submission->description,
                'file_path' => $submission->file_path,
                'created_by' => $request->user()->id,
            ]);

            ArchiveLog::create([
                'document_id' => $document->id,
                'user_id' => $request->user()->id,
                'action' => 'Archived',
                'details' => 'Requester submission approved and archived.',
            ]);

            $submission->update([
                'status' => 'approved',
                'reviewed_by' => $request->user()->id,
                'reviewed_at' => now(),
            ]);
        });

        return redirect()->route('submissions.review')
            ->with('success', 'Submission approved and added to the archive.');
    }

    // Admin/Personnel: reject a submission
    public function reject(Request $request, DocumentSubmission $submission)
    {
        abort_unless(
            in_array($request->user()->role, ['admin', 'personnel'], true),
            403
        );

        $data = $request->validate([
            'review_notes' => ['required', 'string', 'max:2000'],
        ]);

        abort_unless($submission->status === 'pending', 403);

        $submission->update([
            'status' => 'rejected',
            'reviewed_by' => $request->user()->id,
            'review_notes' => $data['review_notes'],
            'reviewed_at' => now(),
        ]);

        return redirect()->route('submissions.review')
            ->with('success', 'Submission rejected.');
    }

    // Secure attachment access
    public function attachment(Request $request, DocumentSubmission $submission)
    {
        $user = $request->user();

        abort_unless($user, 403, 'You must be logged in.');

        $isOwner = (int) $submission->user_id === (int) $user->id;

        $isReviewer = in_array(
            strtolower(trim($user->role ?? '')),
            ['admin', 'personnel'],
            true
        );

        abort_unless(
            $isOwner || $isReviewer,
            403,
            'You are not authorized to access this attachment.'
        );

        $disk = Storage::disk('local');

        abort_unless(
            $submission->file_path && $disk->exists($submission->file_path),
            404,
            'Attachment not found.'
        );

        $path = $disk->path($submission->file_path);

        $mimeType = mime_content_type($path) ?: 'application/octet-stream';

        // Clear accidental output before sending the attachment.
        while (ob_get_level() > 0) {
            ob_end_clean();
        }

        return response()->file($path, [
            'Content-Type' => $mimeType,
            'Content-Disposition' => 'inline',
            'Cache-Control' => 'private, no-store',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
