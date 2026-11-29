<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Executive Access | Black Markt Network Consultancy</title>
    
    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('favicon-32x32.png') }}">
    <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('favicon-16x16.png') }}">
    <link rel="shortcut icon" href="{{ asset('favicon.ico') }}">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        obsidian: '#050505',
                        charcoal: '#070D18',
                        navyCard: '#0B1320',
                        gold: {
                            400: '#DFBA42',
                            500: '#C9A227',
                            600: '#A68218',
                        }
                    },
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                        mono: ['"JetBrains Mono"', 'monospace'],
                    }
                }
            }
        }
    </script>
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="h-full bg-[#050505] font-sans antialiased text-[#CBD5E1] flex items-center justify-center p-4 selection:bg-[#C9A227] selection:text-black relative overflow-hidden">

    <!-- Ambient Gold Glow in Background -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(201,162,39,0.15),transparent_70%)] pointer-events-none"></div>

    <div class="w-full max-w-md rounded-2xl bg-gradient-to-br from-[#0B1320]/95 via-[#070D18]/90 to-[#050505]/95 border border-[#C9A227]/30 shadow-[0_25px_60px_rgba(0,0,0,0.9)] backdrop-blur-xl p-8 relative z-10">
        <!-- Logo & Header -->
        <div class="text-center mb-8">
            <img src="{{ asset('bmn-logo.png') }}" alt="Black Markt Logo" class="h-14 w-auto mx-auto object-contain mb-4">
            <h1 class="text-xl font-bold text-white tracking-tight">
                Black Markt Admin Login
            </h1>
            <p class="text-xs text-[#94A3B8] mt-1.5">
                Enter your credentials to manage the website.
            </p>
        </div>

        @if($errors->any())
            <div class="mb-5 p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-red-200 text-xs">
                {{ $errors->first() }}
            </div>
        @endif

        <!-- Form -->
        <form action="{{ route('admin.login.submit') }}" method="POST" class="space-y-4">
            @csrf
            <div>
                <label class="block text-[11px] uppercase tracking-wider text-[#CBD5E1] font-mono mb-2 font-semibold">
                    Authorized Email / Identifier
                </label>
                <input 
                    type="text" 
                    name="login" 
                    required 
                    value="{{ old('login') }}"
                    placeholder="admin@blackmarkt.network"
                    class="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-xs focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner font-mono"
                >
            </div>

            <div>
                <label class="block text-[11px] uppercase tracking-wider text-[#CBD5E1] font-mono mb-2 font-semibold">
                    Access Password
                </label>
                <input 
                    type="password" 
                    name="password" 
                    required 
                    placeholder="••••••••••••"
                    class="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-xs focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner font-mono"
                >
            </div>

            <div class="pt-2">
                <button 
                    type="submit" 
                    class="w-full h-11 rounded-lg bg-[#C9A227] hover:bg-[#DFBA42] text-black font-semibold text-xs tracking-wider uppercase transition-all shadow-[0_4px_20px_rgba(201,162,39,0.3)] flex items-center justify-center gap-2"
                >
                    <span>Authenticate Session</span>
                    <i data-lucide="arrow-right" class="w-4 h-4 text-black"></i>
                </button>
            </div>
        </form>

        <div class="mt-8 pt-4 border-t border-white/10 text-center">
            <a href="https://blackmarkt.network" class="text-[11px] text-[#94A3B8] hover:text-[#C9A227] transition-colors font-mono">
                &larr; Return to Public Portal
            </a>
        </div>
    </div>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
