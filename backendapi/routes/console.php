<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('admin:reset-password', function () {
    $user = \App\Models\User::where('email', 'admin@blackmarkt.network')
        ->orWhere('username', 'blackmarkt')
        ->first();

    if ($user) {
        $user->password = \Illuminate\Support\Facades\Hash::make('Blackmarkt100.');
        $user->save();
        $this->info("Password for {$user->email} updated to Blackmarkt100.");
    } else {
        \App\Models\User::create([
            'name' => 'Black Markt Admin',
            'username' => 'blackmarkt',
            'email' => 'admin@blackmarkt.network',
            'password' => \Illuminate\Support\Facades\Hash::make('Blackmarkt100.'),
            'role' => 'super_admin',
            'is_active' => true,
        ]);
        $this->info("Created admin user admin@blackmarkt.network with password Blackmarkt100.");
    }
})->purpose('Reset admin password to Blackmarkt100.');
