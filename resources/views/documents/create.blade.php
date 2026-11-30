
@extends('layouts.app')
@section('title','Archive document')
@section('heading','Archive a document')
@section('content')
<link href="https://cdn.jsdelivr.net/npm/tom-select@2.4.3/dist/css/tom-select.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/tom-select@2.4.3/dist/js/tom-select.complete.min.js"></script>

<div class="form-panel">
    <div class="form-intro">
        <h2>New archive record</h2>
        <p class="muted">Enter the document details. DOCUARCH will assign its number automatically.</p>
    </div>

    <form method="POST" action="{{ route('documents.store') }}" enctype="multipart/form-data">
        @csrf

        <div class="form-grid">

            <div class="field">
                <label>Document type *</label>
                <select name="document_type" required>
                    <option value="">Select type</option>
                    <option value="letter" @selected(old('document_type',$document->document_type)==='letter')>Letter</option>
                    <option value="clearance" @selected(old('document_type',$document->document_type)==='clearance')>Clearance Form</option>
                    <option value="report" @selected(old('document_type',$document->document_type)==='report')>Report</option>
                </select>
            </div>

            <div class="field">
                <label>Document title *</label>
                <input name="title" value="{{ old('title',$document->title) }}" required maxlength="200" placeholder="Enter document title">
            </div>

            <!-- SENDER -->
            <div class="field">
                <label>Sender *</label>

                <select id="sender_select" required>
                    <option value="">Select or search sender</option>
                    <option>Office of the University President</option>
                    <option>Office of the Vice President</option>
                    <option>College of Information and Computing Sciences</option>
                    <option>Office of Student Affairs</option>
                    <option>Registrar's Office</option>
                    <option>Records Office</option>
                    <option>Human Resource Management Office</option>
                    <option value="Other">Other (Enter manually)</option>
                </select>

                <input
                    type="text"
                    id="sender_other"
                    placeholder="Enter sender name or office"
                    style="display:none; margin-top:8px;"
                >

                <input type="hidden" name="sender" id="sender_value" value="{{ old('sender',$document->sender) }}">
                <small class="hint">Select a sender or choose Other to enter manually.</small>
            </div>

            <div class="field">
                <label>Recipient</label>
                <input name="recipient" value="{{ old('recipient',$document->recipient) }}" placeholder="Recipient name or office">
            </div>

            <div class="field">
                <label>Document date *</label>
                <input type="date" name="document_date" value="{{ old('document_date',optional($document->document_date)->format('Y-m-d')) }}" required>
            </div>

            <!-- RESPONSIBLE OFFICE -->
            <div class="field">
                <label>Responsible office *</label>

                <select id="office_select" required>
                    <option value="">Select or search office</option>
                    <option>Records Office</option>
                    <option>Registrar's Office</option>
                    <option>Human Resource Management Office</option>
                    <option>Accounting Office</option>
                    <option>Cashier's Office</option>
                    <option>Office of Student Affairs</option>
                    <option>Office of the University President</option>
                    <option>College of Information and Computing Sciences</option>
                    <option value="Other">Other (Enter manually)</option>
                </select>

                <input
                    type="text"
                    id="office_other"
                    placeholder="Enter responsible office"
                    style="display:none; margin-top:8px;"
                >

                <input type="hidden" name="office" id="office_value" value="{{ old('office',$document->office) }}">
                <small class="hint">Select an office or choose Other to enter manually.</small>
            </div>

            <div class="field full-field">
                <label>Description / notes</label>
                <textarea name="description" rows="4" placeholder="Additional details (optional)">{{ old('description',$document->description) }}</textarea>
            </div>

            <div class="field full-field">
                <label>Digital attachment (optional)</label>
                <input type="file" name="attachment" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png">
                <small class="hint">PDF, DOC, DOCX, JPG or PNG · Maximum 10 MB</small>
            </div>

        </div>

        <div class="form-actions">
            <a class="btn light" href="{{ route('documents.index') }}">Cancel</a>
            <button class="btn primary" type="submit">Save to archive</button>
        </div>
    </form>
</div>

<script>

document.addEventListener('DOMContentLoaded', function () {

    function setupSearchableDropdown(selectId, otherId, hiddenId) {
        const select = document.getElementById(selectId);
        const other = document.getElementById(otherId);
        const hidden = document.getElementById(hiddenId);

        const savedValue = hidden.value;

        const dropdown = new TomSelect(select, {
            create: false,
            allowEmptyOption: true,
            placeholder: 'Search or select an option...',
            maxOptions: 100,
            onChange: function(value) {
                if (value === 'Other') {
                    other.style.display = 'block';
                    other.required = true;
                    hidden.value = other.value;
                } else {
                    other.style.display = 'none';
                    other.required = false;
                    other.value = '';
                    hidden.value = value;
                }
            }
        });

        other.addEventListener('input', function () {
            hidden.value = other.value;
        });

        select.closest('form').addEventListener('submit', function () {
            if (dropdown.getValue() === 'Other') {
                hidden.value = other.value.trim();
            }
        });

        if (savedValue) {
            const matchingOption = Array.from(select.options)
                .find(option => option.value === savedValue || option.text === savedValue);

            if (matchingOption) {
                dropdown.setValue(matchingOption.value);
            } else {
                dropdown.setValue('Other');
                other.value = savedValue;
            }
        }
    }

    setupSearchableDropdown('sender_select', 'sender_other', 'sender_value');
    setupSearchableDropdown('office_select', 'office_other', 'office_value');

});

</script>

@endsection
