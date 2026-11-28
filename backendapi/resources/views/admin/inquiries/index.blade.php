@extends('admin.layouts.admin')

@section('title', 'Mandate Inquiries & Leads')

@section('content')
<div class="space-y-6" x-data="{ viewModal: false, activeInq: {} }">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <div class="text-[11px] font-semibold text-[#C9A227] uppercase tracking-widest font-mono">
                DEAL ORIGINATION DESK
            </div>
            <h1 class="text-2xl font-headings font-bold text-white tracking-tight mt-1">
                Mandate Inquiries &amp; Consultations
            </h1>
        </div>

        <div class="flex items-center gap-3">
            <a href="{{ route('admin.inquiries.export') }}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#070D18] border border-white/10 hover:border-[#C9A227]/40 text-xs text-white font-medium shadow-sm transition">
                <i data-lucide="download" class="w-3.5 h-3.5 text-[#C9A227]"></i>
                <span>Export CSV</span>
            </a>
            <a href="{{ route('admin.inquiries.index') }}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#070D18] border border-white/10 hover:border-[#C9A227]/40 text-xs text-white font-medium shadow-sm transition">
                <i data-lucide="rotate-cw" class="w-3.5 h-3.5 text-[#C9A227]"></i>
                <span>Refresh</span>
            </a>
        </div>
    </div>

    <!-- Main Table Container -->
    <div class="rounded-2xl bg-gradient-to-br from-[#0B1320]/95 via-[#070D18]/90 to-[#050505]/95 border border-[#C9A227]/30 shadow-2xl backdrop-blur-xl overflow-hidden">
        <!-- Search & Filter Bar -->
        <div class="p-4 sm:p-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <form action="{{ route('admin.inquiries.index') }}" method="GET" class="relative w-full sm:w-80">
                <input 
                    type="text" 
                    name="search" 
                    value="{{ request('search') }}"
                    placeholder="Search client, email, mandate..." 
                    class="w-full pl-9 pr-4 py-2 text-xs rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] focus:outline-none focus:border-[#C9A227] shadow-inner font-sans"
                >
                <i data-lucide="search" class="w-4 h-4 text-[#64748B] absolute left-3 top-2.5"></i>
            </form>

            <div class="flex items-center gap-2 text-xs text-[#94A3B8]">
                <span>Total Received:</span>
                <span class="font-mono font-bold text-[#C9A227] text-sm">{{ $inquiries->total() }}</span>
            </div>
        </div>

        <!-- Inquiries Table -->
        <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
                <thead class="bg-[#0B1320]/80 border-b border-white/10 text-[#94A3B8] font-mono text-[10px] uppercase tracking-wider">
                    <tr>
                        <th class="p-4 w-12">REF</th>
                        <th class="p-4">CLIENT / PRINCIPAL</th>
                        <th class="p-4">ORGANISATION</th>
                        <th class="p-4">MANDATE SCOPE</th>
                        <th class="p-4">CAPITAL RANGE</th>
                        <th class="p-4">STATUS</th>
                        <th class="p-4">RECEIVED</th>
                        <th class="p-4 text-right">ACTION</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-white/5 text-[#CBD5E1]">
                    @forelse($inquiries as $inq)
                    <tr class="hover:bg-white/[0.02] transition-colors group">
                        <td class="p-4 font-mono text-[#94A3B8]">
                            #{{ $inq->id }}
                        </td>
                        <td class="p-4">
                            <div class="font-semibold text-white group-hover:text-[#C9A227] transition-colors">
                                {{ $inq->name }}
                            </div>
                            <div class="text-[11px] text-[#94A3B8] font-mono mt-0.5">
                                {{ $inq->email }}
                            </div>
                        </td>
                        <td class="p-4 font-medium text-white">
                            {{ $inq->organization ?: '—' }}
                        </td>
                        <td class="p-4 text-[#CBD5E1]">
                            {{ $inq->mandate_type ?: 'General Strategic Mandate' }}
                        </td>
                        <td class="p-4 font-mono font-semibold text-[#C9A227]">
                            {{ $inq->capital_range ?: 'Confidential' }}
                        </td>
                        <td class="p-4">
                            @if($inq->status === 'Unread')
                                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#C9A227]/20 text-[#C9A227] border border-[#C9A227]/40">
                                    UNREAD
                                </span>
                            @elseif($inq->status === 'Read')
                                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10">
                                    REVIEWED
                                </span>
                            @elseif($inq->status === 'In Discussion')
                                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30">
                                    IN DISCUSSION
                                </span>
                            @else
                                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono text-slate-400 bg-white/5">
                                    {{ $inq->status }}
                                </span>
                            @endif
                        </td>
                        <td class="p-4 font-mono text-[11px] text-[#94A3B8]">
                            {{ $inq->created_at ? $inq->created_at->format('d M Y, H:i') : '—' }}
                        </td>
                        <td class="p-4 text-right">
                            <button 
                                @click="activeInq = {{ json_encode($inq) }}; viewModal = true"
                                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C9A227] hover:bg-[#DFBA42] text-black font-semibold text-[11px] shadow-sm transition"
                            >
                                <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                                <span>Inspect Lead</span>
                            </button>
                        </td>
                    </tr>
                    @empty
                    <tr>
                        <td colspan="8" class="p-12 text-center text-[#64748B]">
                            <i data-lucide="inbox" class="w-10 h-10 mx-auto mb-3 text-white/10"></i>
                            <p class="font-medium text-sm">No mandate inquiries recorded yet.</p>
                            <p class="text-xs text-[#64748B] mt-1">Client inquiries submitted from the website will automatically appear here.</p>
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        <!-- Pagination -->
        <div class="p-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#94A3B8] font-mono">
            <div>
                Showing {{ $inquiries->firstItem() ?? 0 }} to {{ $inquiries->lastItem() ?? 0 }} of {{ $inquiries->total() }} submissions
            </div>
            <div>
                {{ $inquiries->links('pagination::tailwind') }}
            </div>
        </div>
    </div>

    <!-- ====================================================
         EXECUTIVE MANDATE INSPECTION MODAL (RICH EMAIL VIEW)
         ==================================================== -->
    <div x-show="viewModal" x-cloak class="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
        <div @click.away="viewModal = false" class="bg-gradient-to-br from-[#0B1320] via-[#070D18] to-[#050505] rounded-2xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 text-xs space-y-5 border border-[#C9A227]/40 relative">
            <!-- Modal Header -->
            <div class="flex items-start justify-between pb-4 border-b border-white/10">
                <div>
                    <span class="text-[10px] font-mono text-[#C9A227] uppercase tracking-widest block font-semibold">
                        INSTITUTIONAL MANDATE DOSSIER
                    </span>
                    <h3 class="text-xl font-headings font-bold text-white mt-1" x-text="activeInq.name"></h3>
                    <p class="text-[12px] text-[#94A3B8] mt-0.5" x-text="activeInq.organization || 'Independent Principal'"></p>
                </div>
                <button @click="viewModal = false" class="text-slate-400 hover:text-white text-2xl font-light leading-none">&times;</button>
            </div>

            <!-- Client Metadata Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#040810] border border-white/10">
                <div>
                    <span class="text-[10px] font-mono text-[#94A3B8] uppercase block">Direct Email</span>
                    <a :href="'mailto:' + activeInq.email" class="text-[#C9A227] hover:underline font-mono text-xs font-semibold mt-0.5 block" x-text="activeInq.email"></a>
                </div>

                <div>
                    <span class="text-[10px] font-mono text-[#94A3B8] uppercase block">Telephone Desk</span>
                    <span class="font-mono text-white text-xs mt-0.5 block" x-text="activeInq.phone || 'Not provided'"></span>
                </div>

                <div>
                    <span class="text-[10px] font-mono text-[#94A3B8] uppercase block">Mandate Scope</span>
                    <span class="text-white font-medium text-xs mt-0.5 block" x-text="activeInq.mandate_type || 'General Strategic Mandate'"></span>
                </div>

                <div>
                    <span class="text-[10px] font-mono text-[#94A3B8] uppercase block">Estimated Capital Range</span>
                    <span class="font-mono text-[#C9A227] font-semibold text-xs mt-0.5 block" x-text="activeInq.capital_range || 'Confidential'"></span>
                </div>
            </div>

            <!-- Email / Inquiry Message Content -->
            <div>
                <span class="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider block mb-2 font-semibold">
                    Submitted Mandate Scope &amp; Deliverables
                </span>
                <div class="p-4 rounded-xl bg-[#040810] border border-white/10 text-slate-200 text-xs leading-relaxed font-sans whitespace-pre-wrap max-h-60 overflow-y-auto scrollbar-thin shadow-inner" x-text="activeInq.message"></div>
            </div>

            <!-- Status & Internal Notes Form -->
            <form :action="'/admin/inquiries/' + activeInq.id + '/status'" method="POST" class="pt-3 border-t border-white/10 space-y-4">
                @csrf
                @method('PUT')
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-[11px] font-mono text-[#CBD5E1] uppercase mb-1.5 font-semibold">Engagement Status</label>
                        <select name="status" x-model="activeInq.status" class="w-full px-3 py-2 rounded-lg bg-[#040810] border border-white/15 text-white text-xs focus:outline-none focus:border-[#C9A227]">
                            <option value="Unread">Unread</option>
                            <option value="Read">Reviewed / Qualified</option>
                            <option value="In Discussion">In Bilateral Discussion</option>
                            <option value="Closed">Mandate Executed / Closed</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-[11px] font-mono text-[#CBD5E1] uppercase mb-1.5 font-semibold">Fiduciary Desk Actions</label>
                        <div class="flex items-center gap-2 pt-0.5">
                            <a :href="'mailto:' + activeInq.email + '?subject=Black%20Markt%20Network%20-%20Mandate%20Engagement%20Acknowledgement'" class="w-full text-center px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-[#C9A227] font-medium text-xs transition">
                                Reply via Email &rarr;
                            </a>
                        </div>
                    </div>
                </div>

                <div>
                    <label class="block text-[11px] font-mono text-[#CBD5E1] uppercase mb-1.5 font-semibold">Internal Partner Notes (Strictly Confidential)</label>
                    <textarea name="internal_notes" x-model="activeInq.internal_notes" rows="2" placeholder="Record internal advisory appraisal notes..." class="w-full p-3 rounded-lg bg-[#040810] border border-white/15 text-white text-xs focus:outline-none focus:border-[#C9A227] resize-none shadow-inner"></textarea>
                </div>

                <div class="flex items-center justify-end gap-3 pt-2">
                    <button type="button" @click="viewModal = false" class="px-4 py-2 rounded-lg border border-white/15 text-slate-400 hover:text-white text-xs transition">
                        Dismiss
                    </button>
                    <button type="submit" class="px-5 py-2 rounded-lg bg-[#C9A227] hover:bg-[#DFBA42] text-black font-semibold text-xs shadow-md transition">
                        Save Status
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>
@endsection
