
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Create Account | DOCUARCH</title>
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
    <style>
    .password-wrapper {
        position: relative;
        width: 100%;
        display: block;
    }

    .password-wrapper input {
        display: block;
        width: 100%;
        box-sizing: border-box;
        padding-right: 48px;
    }

    .toggle-password {
        position: absolute;
        right: 14px;
        top: 50%;
        transform: translateY(-50%);
        background: transparent;
        border: none;
        width: 32px;
        height: 32px;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #64748b;
        cursor: pointer;
        font-size: 18px;
        line-height: 1;
    }

    .toggle-password:hover {
        background: transparent;
        color: #2563eb;
    }

/* MOBILE-FRIENDLY REGISTER PAGE */
@media (max-width: 600px) {

    .login-body {
        padding: 24px 16px;
        min-height: 100vh;
        box-sizing: border-box;
    }

    .login-wrap {
        width: 100%;
        max-width: 440px;
        margin: 0 auto;
    }

    .login-brand {
        margin-bottom: 24px;
        gap: 12px;
    }

    .login-brand h1 {
        font-size: 24px;
    }

    .login-brand p {
        font-size: 14px;
    }

    .login-card {
        width: 100%;
        padding: 28px 22px;
        box-sizing: border-box;
        border-radius: 16px;
    }

    .login-card .eyebrow {
        font-size: 12px;
        letter-spacing: 1px;
    }

    .login-card h2 {
        font-size: 25px;
        line-height: 1.3;
        margin-bottom: 10px;
    }

    .login-card .muted {
        font-size: 15px;
        line-height: 1.6;
        margin-bottom: 24px;
    }

    .login-card form label {
        display: block;
        font-size: 15px;
        font-weight: 600;
        margin-top: 18px;
        margin-bottom: 8px;
    }

    .login-card input,
    .login-card select {
        width: 100%;
        min-height: 48px;
        padding: 12px 14px;
        font-size: 16px;
        border-radius: 9px;
        box-sizing: border-box;
    }

    .password-wrapper input {
        padding-right: 52px;
    }

    .toggle-password {
        width: 40px;
        height: 40px;
        right: 8px;
        font-size: 18px;
    }

    .login-card .btn {
        width: 100%;
        min-height: 50px;
        margin-top: 24px;
        font-size: 16px;
        font-weight: 600;
    }

    .login-note {
        margin-top: 22px;
        font-size: 14px;
        line-height: 1.6;
        text-align: center;
    }

    .login-foot {
        margin-top: 22px;
        font-size: 13px;
        text-align: center;
    }
}

</style>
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
<div class="password-wrapper">
    <input
        id="register_password"
        type="password"
        name="password"
        placeholder="At least 8 characters"
        autocomplete="new-password"
        required
    >

    <button type="button" class="toggle-password"
        onclick="togglePassword('register_password', this)"
        aria-label="Show password">
        👁
    </button>
</div>

<label>Confirm password</label>
<div class="password-wrapper">
    <input
        id="register_password_confirmation"
        type="password"
        name="password_confirmation"
        placeholder="Re-enter your password"
        autocomplete="new-password"
        required
    >

    <button type="button" class="toggle-password"
        onclick="togglePassword('register_password_confirmation', this)"
        aria-label="Show password">
        👁
    </button>
</div>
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
<script>
    function togglePassword(inputId, button) {
        const password = document.getElementById(inputId);

        if (password.type === 'password') {
            password.type = 'text';
            button.textContent = '🙈';
            button.setAttribute('aria-label', 'Hide password');
        } else {
            password.type = 'password';
            button.textContent = '👁';
            button.setAttribute('aria-label', 'Show password');
        }
    }
</script>
</body>
</html>
