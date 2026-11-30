
@extends('layouts.app')

@section('title', $document->document_number)
@section('heading', 'Document details')

@section('content')

@php
    $extension = $document->file_path
        ? strtolower(pathinfo($document->file_path, PATHINFO_EXTENSION))
        : null;

    $fileUrl = $document->file_path
    ? route('documents.attachment', $document)
    : null;
@endphp

<style>
    .preview-frame {
        width: 100%;
        height: 650px;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        background: #f8fafc;
    }

    .preview-image {
        display: block;
        max-width: 100%;
        max-height: 650px;
        margin: 0 auto;
        object-fit: contain;
        border-radius: 8px;
    }

    .archive-record {
        padding: 30px;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        background: white;
    }

    .record-header {
        text-align: center;
        border-bottom: 2px solid #1e293b;
        padding-bottom: 18px;
        margin-bottom: 22px;
    }

    .record-header h2 {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: 1px;
    }

    .record-header p {
        color: #64748b;
        margin-top: 5px;
    }

    .record-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 18px;
    }

    .record-field {
        border-bottom: 1px solid #e2e8f0;
        padding-bottom: 10px;
    }

    .record-field small {
        display: block;
        color: #64748b;
        margin-bottom: 5px;
    }

    .record-field strong {
        color: #0f172a;
    }

    .record-wide {
        grid-column: 1 / -1;
    }

    .record-footer {
        margin-top: 30px;
        padding-top: 15px;
        border-top: 1px solid #cbd5e1;
        color: #64748b;
        font-size: 12px;
    }

    @media print {
        body * {
            visibility: hidden;
        }

        .archive-record,
        .archive-record * {
            visibility: visible;
        }

        .archive-record {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none;
            box-shadow: none;
            padding: 20px;
        }

        .no-print {
            display: none !important;
        }
    }

    @media (max-width: 700px) {
        .record-grid {
            grid-template-columns: 1fr;
        }
    }
</style>

<div class="page-toolbar no-print">
    <div>
        <a class="back-link" href="{{ route('documents.index') }}">
            ← Back to archive
        </a>

        <h2>{{ $document->title }}</h2>
        <p class="muted">{{ $document->document_number }}</p>
    </div>

    
@if(auth()->user()->role === 'admin')
    <div style="display: flex; gap: 10px;">
        <a class="btn primary"
           href="{{ route('documents.edit', $document) }}">
            Edit record
        </a>

        <form action="{{ route('documents.destroy', $document) }}"
              method="POST"
              onsubmit="return confirm('Are you sure you want to delete this document?');">
            @csrf
            @method('DELETE')

            <button type="submit" class="btn danger">
                Delete document
            </button>
        </form>
    </div>
@endif

</div>

{{-- ORIGINAL DIGITAL FILE PREVIEW --}}
<div class="panel no-print" style="margin-bottom: 20px;">
    <div class="panel-heading">
        <div>
            <h3>Original Document Preview</h3>
            <p class="muted">Uploaded digital attachment</p>
        </div>

        @if($fileUrl)
            <a class="btn light"
               href="{{ $fileUrl }}"
               target="_blank"
               rel="noopener">
                Open original file ↗
            </a>
        @endif
    </div>

    @if(!$fileUrl)
        <p class="empty">
            No digital attachment was uploaded for this document.
        </p>

    @elseif($extension === 'pdf')
        <div id="pdf-preview" class="preview-frame"
     style="height: 750px; overflow-y: auto; background: #e5e7eb; padding: 20px;">
    <p id="pdf-loading" style="text-align:center;">
        Loading PDF preview...
    </p>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>

<script>
document.addEventListener('DOMContentLoaded', async function () {
    const url = @json($fileUrl);

    const container = document.getElementById('pdf-preview');
    const loading = document.getElementById('pdf-loading');

    pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    try {
        const pdf = await pdfjsLib.getDocument(url).promise;

        loading.remove();

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
            const page = await pdf.getPage(pageNumber);

            const viewport = page.getViewport({ scale: 1.2 });

            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');

            canvas.width = viewport.width;
            canvas.height = viewport.height;

            canvas.style.display = 'block';
            canvas.style.margin = '0 auto 20px';
            canvas.style.maxWidth = '100%';
            canvas.style.height = 'auto';
            canvas.style.background = 'white';

            container.appendChild(canvas);

            await page.render({
                canvasContext: context,
                viewport: viewport
            }).promise;
        }
    } catch (error) {
        loading.textContent =
            'Unable to display PDF preview. Please use Open original file.';
        console.error('PDF preview error:', error);
    }
});
</script>

    @elseif(in_array($extension, ['jpg', 'jpeg', 'png']))
    <div style="padding: 20px; background: #f8fafc; text-align: center;">

        <img
            src="{{ $fileUrl }}"
            alt="Original scanned document"
            class="preview-image"
            style="width: auto; height: auto; max-width: 100%; max-height: 650px; object-fit: contain;"
            onerror="this.style.display='none'; document.getElementById('image-preview-error').style.display='block';">

        <p id="image-preview-error"
           style="display: none; color: #dc2626; padding: 20px;">
            Unable to display the image preview.
            Please use Open original file.
        </p>

    </div>

    @else
        <div style="padding: 20px;">
            <p>
                This file type cannot be displayed directly in the browser.
            </p>

            <a class="btn light"
               href="{{ $fileUrl }}"
               target="_blank"
               rel="noopener">
                Open or download attachment
            </a>
        </div>
    @endif
</div>

{{-- GENERATED DIGITAL ARCHIVE RECORD --}}
<div class="panel" style="margin-bottom: 20px;">
    <div class="panel-heading no-print">
        <div>
            <h3>Digital Archive Record</h3>
            <p class="muted">
                Generated from the saved document information
            </p>
        </div>

        <button class="btn primary" type="button"
                onclick="window.print()">
            Print archive record
        </button>
    </div>

    <div class="archive-record">
        <div class="record-header">
            <h2>DOCUARCH</h2>
            <p>DOCUMENT ARCHIVING SYSTEM</p>
            <h3 style="margin-top: 15px; font-weight: 700;">
                DIGITAL ARCHIVE RECORD
            </h3>
        </div>

        <div class="record-grid">
            <div class="record-field">
                <small>Document Number</small>
                <strong>{{ $document->document_number }}</strong>
            </div>

            <div class="record-field">
                <small>Document Type</small>
                <strong>{{ $document->type_label }}</strong>
            </div>

            <div class="record-field record-wide">
                <small>Document Title</small>
                <strong>{{ $document->title }}</strong>
            </div>

            <div class="record-field">
                <small>Sender</small>
                <strong>{{ $document->sender }}</strong>
            </div>

            <div class="record-field">
                <small>Recipient</small>
                <strong>{{ $document->recipient ?: '—' }}</strong>
            </div>

            <div class="record-field">
                <small>Document Date</small>
                <strong>{{ $document->document_date->format('F d, Y') }}</strong>
            </div>

            <div class="record-field">
                <small>Responsible Office</small>
                <strong>{{ $document->office }}</strong>
            </div>

            <div class="record-field">
                <small>Archived By</small>
                <strong>{{ $document->creator?->name ?? '—' }}</strong>
            </div>

            <div class="record-field">
                <small>Archive Date</small>
                <strong>{{ $document->created_at->format('F d, Y h:i A') }}</strong>
            </div>

            <div class="record-field">
                <small>Attachment</small>
                <strong>{{ $document->file_path ? 'Available' : 'No attachment' }}</strong>
            </div>

            <div class="record-field record-wide">
                <small>Description / Notes</small>
                <strong>{{ $document->description ?: 'No additional notes.' }}</strong>
            </div>
        </div>

        <div class="record-footer">
            <p>
                This record was generated by DOCUARCH.
                It contains the archived document's saved information.
            </p>

            <p style="margin-top: 8px;">
                Document Reference: {{ $document->document_number }}
            </p>
        </div>
    </div>
</div>

{{-- ARCHIVE HISTORY --}}
<div class="panel no-print">
    <div class="panel-heading">
        <div>
            <h3>Archive history</h3>
            <p class="muted">Recorded actions for this document</p>
        </div>
    </div>

    <div class="activity-list">
        @forelse($document->logs as $log)
            <div class="activity-item">
                <span class="activity-dot"></span>

                <div>
                    <strong>{{ $log->action }}</strong>
                    <p>
                        {{ $log->user?->name ?? 'User' }}
                        · {{ $log->details }}
                    </p>
                    <small>
                        {{ $log->created_at->format('M d, Y h:i A') }}
                    </small>
                </div>
            </div>
        @empty
            <p class="empty">No history available.</p>
        @endforelse
    </div>

    @if(auth()->user()->role === 'admin')
        <form method="POST"
              action="{{ route('documents.destroy', $document) }}"
              onsubmit="return confirm('Delete this document record? Its archive logs will also be removed.')"
              style="margin-top: 20px;">
            @csrf
            @method('DELETE')

            <button class="btn danger" type="submit">
                Delete record
            </button>
        </form>
    @endif
</div>

@endsection
