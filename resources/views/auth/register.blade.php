
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Create Account | DOCUARCH</title>
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>

<body class="login-body">
<div class="login-wrap">

    <div class="login-brand">
        <span class="brand-mark large">D</span>
        <div>
            <h1>DOCUARCH</h1>
            <p>Document Archiving System</p>
        </div>
    </div>

    <div class="login-card">
        <span class="eyebrow">NEW USER REGISTRATION</span>
        <h2>Create your account</h2>
        <p class="muted">Register to access the DOCUARCH document archive.</p>

        @if($errors->any())
            <div class="alert error">
                {{ $errors->first() }}
            </div>
        @endif

        <form method="POST" action="{{ route('register.post') }}">
            @csrf

            <label>Full name</label>
            <input
                type="text"
                name="name"
                value="{{ old('name') }}"
                placeholder="Enter your full name"
                autocomplete="name"
                required
            >

            <label>Email address</label>
            <input
                type="email"
                name="email"
                value="{{ old('email') }}"
                placeholder="name@office.com"
                autocomplete="email"
                required
            >

            <label>Password</label>
            <input
                type="password"
                name="password"
                placeholder="At least 8 characters"
                autocomplete="new-password"
                required
            >

            <label>Confirm password</label>
            <input
                type="password"
                name="password_confirmation"
                placeholder="Re-enter your password"
                autocomplete="new-password"
                required
            >

<label>Account role</label>
<select name="role" required>
    <option value="" disabled selected>Select your role</option>
    <option value="requester">Requester</option>
    <option value="personnel">Personnel</option>
</select>

            <button class="btn primary full" type="submit">
                Create Account
            </button>
        </form>

        <div class="login-note">
            Already have an account?
            <a href="{{ route('login') }}">Sign in</a>
        </div>
    </div>

    <div class="login-foot">
        © {{ date('Y') }} DOCUARCH
    </div>

</div>
</body>
</html>
