<?php

namespace App\Http\Controllers;

use App\Models\Document;
use App\Models\ArchiveLog;
use App\Models\DocumentDownloadRequest;
use App\Models\DocumentPrintRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class DocumentController extends Controller
{
    private const TYPES = ['letter', 'clearance', 'report'];

    public function index(Request $request)
    {
        $query = Document::query();

        if ($request->filled('q')) {
            $term = $request->q;

            $query->where(function ($q) use ($term) {
                $q->where('document_number', 'like', "%{$term}%")
                    ->orWhere('title', 'like', "%{$term}%")
                    ->orWhere('sender', 'like', "%{$term}%")
                    ->orWhere('recipient', 'like', "%{$term}%");
            });
        }

        if ($request->filled('type') && in_array($request->type, self::TYPES, true)) {
            $query->where('document_type', $request->type);
        }

        if ($request->filled('date')) {
            $query->whereDate('document_date', $request->date);
        }

        $documents = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Documents/Index', [
            'documents' => $documents,
            'filters' => $request->only(['q', 'type', 'date']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Documents/Create');
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);

        $document = DB::transaction(function () use ($data, $request) {
            $year = now()->year;

            $prefixes = [
                'letter' => 'LTR',
                'clearance' => 'CLR',
                'report' => 'RPT',
            ];

            $last = Document::where('document_type', $data['document_type'])
                ->where('year', $year)
                ->lockForUpdate()
                ->max('sequence_number');

            $sequence = ((int) $last) + 1;

            $data['year'] = $year;
            $data['sequence_number'] = $sequence;
            $data['document_number'] = $prefixes[$data['document_type']]
                . '-' . $year . '-'
                . str_pad((string) $sequence, 4, '0', STR_PAD_LEFT);

            $data['created_by'] = $request->user()->id;

            if ($request->hasFile('attachment')) {
                $data['file_path'] = $request->file('attachment')
                    ->store('documents', 'local');
            }

            unset($data['attachment']);

            $doc = Document::create($data);

            ArchiveLog::create([
                'document_id' => $doc->id,
                'user_id' => $request->user()->id,
                'action' => 'Archived',
                'details' => 'Document record created.',
            ]);

            return $doc;
        });

        return redirect()
            ->route('documents.show', $document)
            ->with('success', 'Document archived successfully.');
    }

    public function attachment(Document $document)
    {
        abort_unless($document->file_path, 404);

        $disk = Storage::disk('local');

        abort_unless($disk->exists($document->file_path), 404);

        $path = $disk->path($document->file_path);

        if (ob_get_level() > 0 && ob_get_length() !== false) {
            ob_clean();
        }

        return response()->file($path, [
            'Content-Type' => mime_content_type($path),
            'Cache-Control' => 'private, no-store',
        ]);
    }

    public function download(Request $request, Document $document)
    {
        $user = $request->user();

        abort_unless(
            in_array($user->role, ['admin', 'personnel', 'requester'], true),
            403
        );

        abort_unless($document->file_path, 404);

        if ($user->role === 'requester') {
            $approved = DocumentDownloadRequest::where('document_id', $document->id)
                ->where('requester_id', $user->id)
                ->where('status', 'approved')
                ->exists();

            abort_unless($approved, 403, 'Download permission has not been approved.');
        }

        $disk = Storage::disk('local');

        abort_unless($disk->exists($document->file_path), 404);

        $extension = pathinfo($document->file_path, PATHINFO_EXTENSION);

        $filename = $document->document_number
            . ($extension ? '.' . $extension : '');

        return $disk->download($document->file_path, $filename);
    }

    public function show(Document $document)
    {
        $user = auth()->user();

        abort_unless($user, 403);

        ArchiveLog::create([
            'document_id' => $document->id,
            'user_id' => $user->id,
            'action' => 'Retrieved',
            'details' => 'Document record viewed.',
        ]);

        $document->load(['logs.user', 'creator']);

        $downloadRequest = null;
        $printRequest = null;

        $canDownload = in_array($user->role, ['admin', 'personnel'], true);
        $canPrint = in_array($user->role, ['admin', 'personnel'], true);

        if ($user->role === 'requester') {
            $downloadRequest = DocumentDownloadRequest::where('document_id', $document->id)
                ->where('requester_id', $user->id)
                ->latest()
                ->first();

            $canDownload = $downloadRequest?->status === 'approved';

            $printRequest = DocumentPrintRequest::where('document_id', $document->id)
                ->where('requester_id', $user->id)
                ->latest()
                ->first();

            $canPrint = $printRequest?->status === 'approved';
        }

        return Inertia::render('Documents/Show', [
            'document' => array_merge(
                $document->toArray(),
                [
                    'can_edit' => $user->role === 'admin',
                ]
            ),
            'role' => $user->role,
            'can_download' => $canDownload,
            'can_print' => $canPrint,
            'watermark' => $user->name . ' • ' . $document->document_number,
            'download_request' => $downloadRequest ? [
                'status' => $downloadRequest->status,
                'review_notes' => $downloadRequest->review_notes,
            ] : null,
            'print_request' => $printRequest ? [
                'status' => $printRequest->status,
                'review_notes' => $printRequest->review_notes,
            ] : null,
            'flash' => [
                'success' => session('success'),
            ],
        ]);
    }

    public function edit(Document $document)
    {
        return Inertia::render('Documents/Edit', [
            'document' => $document,
        ]);
    }

    public function update(Request $request, Document $document)
    {
        $data = $this->validated($request, true);

        if ($request->hasFile('attachment')) {
            if ($document->file_path) {
                Storage::disk('local')->delete($document->file_path);
            }

            $data['file_path'] = $request->file('attachment')
                ->store('documents', 'local');
        }

        unset($data['attachment']);

        $document->update($data);

        ArchiveLog::create([
            'document_id' => $document->id,
            'user_id' => $request->user()->id,
            'action' => 'Updated',
            'details' => 'Document record updated.',
        ]);

        return redirect()
            ->route('documents.show', $document)
            ->with('success', 'Document updated successfully.');
    }

    public function destroy(Document $document)
    {
        if ($document->file_path) {
            Storage::disk('local')->delete($document->file_path);
        }

        $document->delete();

        return redirect()
            ->route('documents.index')
            ->with('success', 'Document record deleted.');
    }

    private function validated(Request $request, bool $update = false): array
    {
        return $request->validate([
            'document_type' => ['required', Rule::in(self::TYPES)],
            'title' => ['required', 'string', 'max:200'],
            'sender' => ['required', 'string', 'max:150'],
            'recipient' => ['nullable', 'string', 'max:150'],
            'document_date' => ['required', 'date'],
            'office' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:2000'],
            'attachment' => [
                'nullable',
                'file',
                'mimes:pdf,doc,docx,jpg,jpeg,png',
                'max:10240',
            ],
        ]);
    }
}
