'use client';

import Link from 'next/link';
import {
    FiArrowRight,
    FiShield,
    FiSend,
    FiCreditCard,
    FiFileText,
    FiTrendingUp,
    FiLock,
    FiCheckCircle,
    FiSmartphone,
    FiUsers,
    FiLayers,
    FiActivity,
} from 'react-icons/fi';
import { useAuth } from './providers';

const DASHBOARD_BY_ROLE = {
    Admin: '/admin/overview',
    'Bank Staff': '/staff/overview',
    Customer: '/customer',
};

export default function LandingPage() {
    const { user } = useAuth();
    const dashboardHref = user ? (DASHBOARD_BY_ROLE[user.role] || '/customer') : '/login';

    const features = [
        {
            title: 'Instant Fund Transfers',
            desc: 'Send money across your own accounts or to other NestBank customers with Transaction PIN authorization and idempotency protection.',
            icon: FiSend,
        },
        {
            title: 'Multi-Account Banking',
            desc: 'Manage Savings, Current, and Business accounts with real-time ledger, available, and held balance tracking.',
            icon: FiCreditCard,
        },
        {
            title: 'Deposit & Withdrawal Workflow',
            desc: 'Submit deposit and withdrawal requests with automatic fund reservation on pending withdrawals and staff/admin review.',
            icon: FiTrendingUp,
        },
        {
            title: 'End-to-End Loan Servicing',
            desc: 'Apply for Personal, Home, Business, Auto, or Education loans with live EMI calculation and full repayment schedules.',
            icon: FiFileText,
        },
        {
            title: 'Ledger e-Statements',
            desc: 'Generate period-based statements directly from verified ledger entries with CSV export and print/PDF support.',
            icon: FiActivity,
        },
        {
            title: 'NestPay Mobile Wallet (Soon)',
            desc: 'Our upcoming mobile payment experience for instant QR merchant pay, bill settlements, and mobile top-ups.',
            icon: FiSmartphone,
            badge: 'Upcoming',
        },
    ];

    const workspaces = [
        {
            role: 'Customer Portal',
            subtitle: 'Self-Service Digital Banking',
            points: [
                'Unified balance & monthly inflow dashboard',
                'PIN-verified transfers & instant receipts',
                'Loan applications, EMI schedules & e-statements',
            ],
            cta: 'Customer Login',
            href: '/login',
        },
        {
            role: 'Bank Staff Desk',
            subtitle: 'Guided Onboarding & Operations',
            points: [
                '5-step KYC customer registration with draft saving',
                'Duplicate detection on mobile, email & NID',
                'Request verification & suspicious transaction flagging',
            ],
            cta: 'Staff Portal',
            href: '/login',
        },
        {
            role: 'Admin Command Center',
            subtitle: 'Governance, Risk & Liquidity',
            points: [
                'Bank-wide analytics, approvals & loan disbursement',
                'Account freeze/unfreeze & transaction limit controls',
                'Append-only audit logs & versioned banking settings',
            ],
            cta: 'Admin Console',
            href: '/login',
        },
    ];

    return (
        <div className="min-h-full bg-surface text-primary">
            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-primary/15">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                        <div className="space-y-6 lg:col-span-7">
                            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-bold text-accent">
                                <FiShield className="h-3.5 w-3.5" />
                                <span>Digital Banking Management System</span>
                            </div>

                            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.12]">
                                Modern Digital Banking, Built for{' '}
                                <span className="text-accent">Trust & Precision.</span>
                            </h1>

                            <p className="max-w-2xl text-base leading-relaxed text-primary/75 sm:text-lg">
                                NestBank unifies customer self-service, guided staff KYC onboarding, and executive risk governance on an atomic double-entry ledger architecture.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                {user ? (
                                    <Link
                                        href={dashboardHref}
                                        className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                                    >
                                        Go to {user.role} Dashboard <FiArrowRight className="h-4 w-4" />
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href="/register"
                                            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                                        >
                                            Open Customer Account <FiArrowRight className="h-4 w-4" />
                                        </Link>
                                        <Link
                                            href="/login"
                                            className="inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-surface px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
                                        >
                                            Sign In to Portal
                                        </Link>
                                    </>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-primary/70">
                                <span className="inline-flex items-center gap-1.5">
                                    <FiCheckCircle className="h-4 w-4 text-emerald-600" /> Atomic Double-Entry Ledger
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <FiCheckCircle className="h-4 w-4 text-emerald-600" /> Role-Isolated RBAC
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <FiCheckCircle className="h-4 w-4 text-emerald-600" /> PIN-Authorized Transfers
                                </span>
                            </div>
                        </div>

                        {/* Right Visual Snapshot Card */}
                        <div className="lg:col-span-5">
                            <div className="rounded-2xl border border-primary/20 bg-primary p-6 text-surface shadow-xl space-y-5">
                                <div className="flex items-center justify-between border-b border-surface/15 pb-4">
                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-surface/65">NestBank Savings</p>
                                        <p className="mt-0.5 font-mono text-sm font-semibold">NB •••• 4582</p>
                                    </div>
                                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                                        Active
                                    </span>
                                </div>

                                <div>
                                    <p className="text-xs text-surface/70">Available Balance</p>
                                    <p className="mt-1 text-3xl font-extrabold tracking-tight">৳1,42,500.00</p>
                                    <p className="mt-1 text-[11px] text-surface/65">
                                        Ledger verified • Real-time hold protection
                                    </p>
                                </div>

                                <div className="space-y-2.5 rounded-xl bg-white/10 p-3.5 text-xs">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">Fund Transfer Sent</span>
                                        <span className="font-bold text-rose-300">-৳12,500</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">Approved Branch Deposit</span>
                                        <span className="font-bold text-emerald-300">+৳45,000</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">Loan Installment Cleared</span>
                                        <span className="font-bold text-surface/85">-৳8,250</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-1 text-[11px] text-surface/70">
                                    <span className="inline-flex items-center gap-1.5">
                                        <FiLock className="h-3.5 w-3.5 text-accent" /> Protected by Audit Trail
                                    </span>
                                    <span>BDT (৳)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
                <div className="max-w-2xl space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">Core Banking Modules</p>
                    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Complete Financial Workflows, End to End
                    </h2>
                    <p className="text-sm text-primary/75">
                        Every operation validates ownership, limits, and balances on the server before writing immutable ledger entries.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((f) => {
                        const Icon = f.icon;
                        return (
                            <div
                                key={f.title}
                                className="rounded-xl border border-primary/20 bg-surface p-5 shadow-sm transition hover:border-accent/50"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="rounded-xl bg-accent/15 p-3 text-accent">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    {f.badge && (
                                        <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-accent">
                                            {f.badge}
                                        </span>
                                    )}
                                </div>
                                <h3 className="mt-4 text-base font-bold">{f.title}</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-primary/75">{f.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Role Workspaces */}
            <section id="workspaces" className="border-y border-primary/15 bg-primary/[0.03]">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
                    <div className="max-w-2xl space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-accent">Role-Based Access Control</p>
                        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Three Dedicated Banking Workspaces
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {workspaces.map((ws) => (
                            <div
                                key={ws.role}
                                className="flex flex-col justify-between rounded-xl border border-primary/20 bg-surface p-6 shadow-sm space-y-5"
                            >
                                <div className="space-y-3">
                                    <div className="inline-flex items-center gap-2 text-xs font-bold text-accent">
                                        <FiUsers className="h-4 w-4" />
                                        <span>{ws.subtitle}</span>
                                    </div>
                                    <h3 className="text-xl font-bold">{ws.role}</h3>
                                    <ul className="space-y-2 pt-1 text-xs text-primary/80">
                                        {ws.points.map((pt) => (
                                            <li key={pt} className="flex items-start gap-2">
                                                <FiCheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link
                                    href={user ? dashboardHref : ws.href}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-4 py-2.5 text-xs font-semibold hover:bg-accent hover:text-white hover:border-accent transition"
                                >
                                    {user ? 'Open Workspace' : ws.cta} <FiArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Security & Footer */}
            <section id="security" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
                <div className="rounded-2xl border border-primary/20 bg-primary p-6 sm:p-10 text-surface shadow-sm">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <div className="space-y-3 lg:col-span-8">
                            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                                <FiLayers className="h-4 w-4" /> Financial Integrity & Security
                            </div>
                            <h2 className="text-2xl font-bold sm:text-3xl">
                                Built with Server-Side Validation & Append-Only Audit Trails
                            </h2>
                            <p className="text-sm text-surface/80 max-w-2xl">
                                Passwords and Transaction PINs are hashed with bcrypt, identity document numbers are encrypted with AES-256-GCM, and every sensitive administrative or staff action is recorded in an immutable audit log.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-xs font-semibold text-white hover:opacity-90 transition"
                            >
                                Launch NestBank <FiArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="border-t border-primary/15 py-6 text-center text-xs text-primary/65">
                <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p>© 2026 NestBank Digital Banking System. Simulated banking platform.</p>
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="hover:text-accent">Sign In</Link>
                        <Link href="/register" className="hover:text-accent">Register</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
