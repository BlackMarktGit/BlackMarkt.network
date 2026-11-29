<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Executive Terminal') | Black Markt Network</title>
    
    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('favicon-32x32.png') }}">
    <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('favicon-16x16.png') }}">
    <link rel="shortcut icon" href="{{ asset('favicon.ico') }}">
    
    <!-- Google Fonts: Inter & Plus Jakarta Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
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
    
    <!-- Alpine.js & Lucide Icons -->
    <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.8/dist/cdn.min.js"></script>
    <script src="https://unpkg.com/lucide@latest"></script>

    <style>
        [x-cloak] { display: none !important; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: rgba(201, 162, 39, 0.25); border-radius: 9999px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(201, 162, 39, 0.5); }
    </style>
</head>
<body class="h-full bg-[#050505] text-[#CBD5E1] font-sans antialiased selection:bg-[#C9A227] selection:text-black" x-data="{ sidebarOpen: true }">
    <div class="min-h-full flex">
        
        <!-- ==========================================
             BLACK MARKT LUXURY OBSIDIAN SIDEBAR
             ========================================== -->
        <aside 
            class="w-64 bg-[#070D18] flex-shrink-0 flex flex-col transition-all duration-300 border-r border-white/10 z-30"
            :class="{ '-ml-64': !sidebarOpen }"
        >
            <!-- Logo Header -->
            <div class="h-20 flex items-center px-6 border-b border-white/10 bg-[#0B1320]/60 gap-3">
                <a href="{{ route('admin.dashboard') }}" class="flex items-center gap-3 min-w-0">
                    <img src="{{ asset('bmn-logo.png') }}" alt="Black Markt Logo" class="h-10 w-auto object-contain shrink-0">
                    <div class="min-w-0">
                        <span class="block text-sm font-bold text-white tracking-wide truncate">Black Markt</span>
                        <span class="text-[10px] text-[#C9A227] uppercase font-mono tracking-wider block">Admin Portal</span>
                    </div>
                </a>
            </div>

            <!-- Navigation Links -->
            <nav class="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto text-xs font-medium">
                <!-- 1. Dashboard -->
                <a href="{{ route('admin.dashboard') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.dashboard') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                    <i data-lucide="layout-dashboard" class="w-4 h-4"></i>
                    <span>Dashboard</span>
                </a>

                <!-- 2. Mandate Inquiries (Lead Desk) -->
                <a href="{{ route('admin.inquiries.index') }}" class="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.inquiries.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                    <div class="flex items-center gap-3">
                        <i data-lucide="mail" class="w-4 h-4"></i>
                        <span>Contact Messages &amp; Leads</span>
                    </div>
                    @php
                        $unreadCount = \App\Models\Inquiry::where('status', 'Unread')->count();
                    @endphp
                    @if($unreadCount > 0)
                        <span class="px-1.5 py-0.2 rounded text-[11px] font-mono font-bold {{ request()->routeIs('admin.inquiries.*') ? 'bg-black text-[#C9A227]' : 'bg-[#C9A227] text-black' }}">
                            {{ $unreadCount }}
                        </span>
                    @endif
                </a>

                <!-- 3. Practices & Advisory -->
                <a href="{{ route('admin.practices.index') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.practices.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                    <i data-lucide="briefcase" class="w-4 h-4"></i>
                    <span>Advisory Practices</span>
                </a>

                <!-- 4. Transactions -->
                <a href="{{ route('admin.transactions.index') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.transactions.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                    <i data-lucide="landmark" class="w-4 h-4"></i>
                    <span>Transactions</span>
                </a>

                <!-- 5. Research & Publications -->
                <a href="{{ route('admin.blog.posts.index') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.blog.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                    <i data-lucide="file-text" class="w-4 h-4"></i>
                    <span>Research & Insights</span>
                </a>

                <!-- 6. Pages Management -->
                <a href="{{ route('admin.pages.index') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.pages.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                    <i data-lucide="layers" class="w-4 h-4"></i>
                    <span>Website Pages</span>
                </a>

                <!-- 7. Hub Locations -->
                <a href="{{ route('admin.locations.index') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.locations.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                    <i data-lucide="globe" class="w-4 h-4"></i>
                    <span>Financial Hubs</span>
                </a>

                <!-- 8. Subscribers -->
                <a href="{{ route('admin.newsletters.index') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.newsletters.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                    <i data-lucide="mail" class="w-4 h-4"></i>
                    <span>Newsletter Leads</span>
                </a>

                <div class="pt-4 border-t border-white/10 mt-4 space-y-1.5">
                    <!-- Global Settings -->
                    <a href="{{ route('admin.settings.index') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.settings.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                        <i data-lucide="settings" class="w-4 h-4"></i>
                        <span>Platform Settings</span>
                    </a>

                    <!-- Profile -->
                    <a href="{{ route('admin.profile.edit') }}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors {{ request()->routeIs('admin.profile.*') ? 'bg-[#C9A227] !text-black font-semibold shadow-md shadow-[#C9A227]/20' : '' }}">
                        <i data-lucide="user" class="w-4 h-4"></i>
                        <span>Admin Profile</span>
                    </a>
                </div>
            </nav>

            <!-- Bottom Live Portal Link -->
            <div class="p-3 border-t border-white/10 bg-[#0B1320]/40">
                <a href="https://blackmarkt.network" target="_blank" class="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-[11.5px] text-[#C9A227] transition-colors border border-white/5">
                    <span class="flex items-center gap-2">
                        <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                        <span>View Live Portal</span>
                    </span>
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                </a>
            </div>
        </aside>

        <!-- Main Content Wrapper -->
        <div class="flex-1 flex flex-col min-w-0 bg-[#050505]">
            <!-- Top Navigation Header -->
            <header class="h-16 bg-[#070D18]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-20">
                <div class="flex items-center gap-4">
                    <button @click="sidebarOpen = !sidebarOpen" class="text-slate-400 hover:text-[#C9A227] transition-colors p-1">
                        <i data-lucide="menu" class="w-5 h-5"></i>
                    </button>
                    <div class="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                        <span class="text-[#C9A227] uppercase font-semibold">Institutional Governance</span>
                        <span class="text-white/20">&bull;</span>
                        <span>London HQ</span>
                    </div>
                </div>

                <div class="flex items-center gap-4">
                    <div class="flex items-center gap-3 text-right">
                        <div class="hidden sm:block">
                            <span class="block text-xs font-semibold text-white">{{ auth()->user()->name ?? 'Executive Desk' }}</span>
                            <span class="block text-[10px] text-[#94A3B8] font-mono">{{ auth()->user()->email ?? 'admin@blackmarkt.network' }}</span>
                        </div>
                        <div class="w-8 h-8 rounded-full bg-[#C9A227]/20 border border-[#C9A227]/50 flex items-center justify-center text-[#C9A227] font-bold text-xs">
                            {{ substr(auth()->user()->name ?? 'A', 0, 1) }}
                        </div>
                    </div>

                    <form action="{{ route('admin.logout') }}" method="POST">
                        @csrf
                        <button type="submit" class="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-white/5 transition-colors" title="Sign Out">
                            <i data-lucide="log-out" class="w-4 h-4"></i>
                        </button>
                    </form>
                </div>
            </header>

            <!-- Main Page Body -->
            <main class="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
                @if(session('success'))
                    <div class="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between shadow-lg">
                        <div class="flex items-center gap-2">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400"></i>
                            <span>{{ session('success') }}</span>
                        </div>
                    </div>
                @endif

                @yield('content')
            </main>
        </div>
    </div>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
