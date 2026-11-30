<?php

namespace App\Http\Controllers; 

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $users = User::latest()->paginate(12);

        return Inertia::render('Users/Index', [
            'users' => $users,
        ]);
    }

    public function create()
    {
        return Inertia::render('Users/Create', [
            'user' => new User(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:180', 'unique:users,email'],
            'role' => ['required', Rule::in(['admin', 'personnel', 'requester'])],
            'office' => ['nullable', 'string', 'max:150'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $data['password'] = Hash::make($data['password']);

        User::create($data);

        return redirect()->route('users.index')
            ->with('success', 'User account created.');
    }

    public function edit(User $user)
    {
        return Inertia::render('Users/Edit', [
            'user' => $user,
        ]);
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => [
                'required',
                'email',
                'max:180',
                Rule::unique('users')->ignore($user->id),
            ],
            'role' => ['required', Rule::in(['admin', 'personnel', 'requester'])],
            'office' => ['nullable', 'string', 'max:150'],
            'password' => ['nullable', 'string', 'min:8', 'confirmed'],
        ]);

        // Prevent an Admin from removing their own Admin role.
        if (
            (int) $user->id === (int) auth()->id()
            && $data['role'] !== 'admin'
        ) {
            abort(422, 'You cannot change your own Admin role.');
        }

        // Prevent removing the last remaining Admin role.
        if (
            $user->role === 'admin'
            && $data['role'] !== 'admin'
            && User::where('role', 'admin')->count() <= 1
        ) {
            abort(422, 'You cannot remove the last Admin account.');
        }

        if (filled($data['password'] ?? null)) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);

        return redirect()->route('users.index')
            ->with('success', 'User account updated.');
    }

    public function destroy(User $user)
    {
        // Prevent deleting your own account.
        abort_if(
            (int) $user->id === (int) auth()->id(),
            422,
            'You cannot delete your own account.'
        );

        // Prevent deleting the last remaining Admin.
        if (
            $user->role === 'admin'
            && User::where('role', 'admin')->count() <= 1
        ) {
            abort(422, 'You cannot delete the last Admin account.');
        }

        $user->delete();

        return redirect()->route('users.index')
            ->with('success', 'User account deleted.');
    }
}
