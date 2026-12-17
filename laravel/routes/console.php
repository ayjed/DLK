<?php

use App\Models\User;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Hash;

Artisan::command('dlk:admin {email}', function () {
    $email = $this->argument('email');
    if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $this->error('Enter a valid email.');

        return 1;
    }
    $password = $this->secret('Administrator password (at least 12 characters)');
    if (! is_string($password) || strlen($password) < 12) {
        $this->error('Password must contain at least 12 characters.');

        return 1;
    }
    $admin = User::firstOrNew(['email' => $email]);
    $admin->name = 'DLK Administrator';
    $admin->password = Hash::make($password);
    $admin->is_admin = true;
    $admin->save();
    $this->info('Administrator saved.');
})->purpose('Provision a DLK administrator');
