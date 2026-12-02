
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login | DOCUARCH</title>
    <style>
        * { box-sizing: border-box; }

        body {
            margin: 0;
            min-height: 100vh;
            font-family: Arial, sans-serif;
            background: #f1f5f9;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            color: #172554;
        }

        .container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            width: 100%;
            max-width: 950px;
            min-height: 570px;
            background: white;
            border-radius: 18px;
            overflow: hidden;
            box-shadow: 0 20px 55px rgba(15, 23, 42, .12);
        }

        .welcome {
            background: #10264a;
            color: white;
            padding: 65px 48px;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .logo {
            width: 54px;
            height: 54px;
            border-radius: 13px;
            background: #2563eb;
            display: grid;
            place-items: center;
            font-size: 27px;
            font-weight: bold;
            margin-bottom: 28px;
        }

        .welcome h1 { font-size: 34px; margin: 0 0 15px; }
        .welcome p { color: #cbd5e1; line-height: 1.8; }

        .form-area {
            padding: 65px 48px;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .form-area h2 { font-size: 28px; margin: 0 0 8px; }
        .subtitle { color: #64748b; margin-bottom: 30px; }

        label {
            display: block;
            font-size: 14px;
            font-weight: bold;
            margin: 18px 0 8px;
        }
input[type="email"], input[type="password"], .password-wrapper input {
    display: block;
    width: 100%;
    height: 47px;
    padding: 14px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 14px;
    box-sizing: border-box;
}
.password-wrapper {
    position: relative;
    width: 100%;
    display: block;
}

.password-wrapper input {
    display: block;
    width: 100%;
    box-sizing: border-box;
}

.password-wrapper input {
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

.toggle-password:focus,
.toggle-password:active {
    outline: none;
    background: transparent;
    transform: translateY(-50%);
}

.toggle-password:hover {
    background: none;
    color: #2563eb;
}
        input:focus {
            outline: none;
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, .12);
        }

        .remember {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 13px;
            color: #475569;
            margin: 18px 0 24px;
        }

        .remember label { margin: 0; font-weight: normal; }

        button {
            width: 100%;
            padding: 15px;
            border: 0;
            border-radius: 8px;
            background: #2563eb;
            color: white;
            font-weight: bold;
            font-size: 15px;
            cursor: pointer;
        }

        button:hover { background: #1d4ed8; }

        .register {
            text-align: center;
            margin-top: 25px;
            font-size: 14px;
            color: #64748b;
        }

        a { color: #2563eb; font-weight: bold; text-decoration: none; }

        .error {
            color: #dc2626;
            font-size: 13px;
            margin-top: 6px;
        }

        .success {
            color: #15803d;
            background: #dcfce7;
            padding: 12px;
            border-radius: 8px;
            font-size: 13px;
            margin-bottom: 15px;
        }

        @media (max-width: 700px) {
            .container { grid-template-columns: 1fr; }
            .welcome { padding: 35px; }
            .form-area { padding: 35px; }
        }
    </style>
</head>
<body>
    <main class="container">
        <section class="welcome">
            <div class="logo">D</div>
            <h1>DOCUARCH</h1>
            <p>Document Archiving System</p>
            <p>A centralized platform for organizing, preserving, and accessing institutional documents securely.</p>
        </section>

        <section class="form-area">
            <h2>Welcome Back</h2>
            <p class="subtitle">Sign in to access your DOCUARCH account.</p>

            @if (session('success'))
                <div class="success">{{ session('success') }}</div>
            @endif

            <form method="POST" action="{{ route('login.post') }}">
                @csrf

                <label for="email">Email Address</label>
                <input id="email" type="email" name="email"
                    value="{{ old('email') }}" placeholder="Enter your email"
                    autocomplete="username" required>
                @error('email')
                    <div class="error">{{ $message }}</div>
                @enderror

                <label for="password">Password</label>
                <div class="password-wrapper">
    <input id="password" type="password" name="password"
        placeholder="Enter your password"
        autocomplete="current-password" required>

    <button type="button" class="toggle-password"
        onclick="togglePassword()"
        aria-label="Show password">
        <span id="eyeIcon">👁</span>
    </button>
</div>
                @error('password')
                    <div class="error">{{ $message }}</div>
                @enderror

                <div class="remember">
                    <input type="checkbox" id="remember" name="remember" value="1">
                    <label for="remember">Remember me</label>
                </div>

                <button type="submit">Sign In</button>
            </form>

            <div class="register">
                Don't have an account?
                <a href="{{ route('register') }}">Create Account</a>
            </div>
        </section>
    </main>
    <script>
    function togglePassword() {
        const password = document.getElementById('password');
        const eyeIcon = document.getElementById('eyeIcon');
        const toggleButton = document.querySelector('.toggle-password');

        if (password.type === 'password') {
            password.type = 'text';
            eyeIcon.textContent = '🙈';
            toggleButton.setAttribute('aria-label', 'Hide password');
        } else {
            password.type = 'password';
            eyeIcon.textContent = '👁';
            toggleButton.setAttribute('aria-label', 'Show password');
        }
    }
</script>
</body>
</html>
