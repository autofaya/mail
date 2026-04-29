import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

const previewImage =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCGrru2RHvibMONBO38nTXP6IWVEtoThDdJsHv9oM93JNohbNNFXjZkHYSIU91KXIE3uWa9b82lIcqYN-9Hbm1SVomd0alCTSCMUtBxS4ODxSMkBW7CciIh0KxZpom6Oz2-UHNhh0y5JYmJRjYVFjaK5vjCHZWpUKsYtZ8DD5gDs3qkt3Vxiyiljq0mQaxd7UuuJGZvKinqQ9mDlteG4okO4C2ghNHpOEqboRGNro_M0Uf65EV5L7-SOXfTpqrDARxrjyTUmnm6Q2s';

function MaterialIcon({
    children,
    className = '',
    filled = false,
}: {
    children: string;
    className?: string;
    filled?: boolean;
}) {
    return (
        <span
            className={`material-symbols-outlined ${className}`}
            style={{ fontVariationSettings: `'FILL' ${filled ? 1 : 0}` }}
        >
            {children}
        </span>
    );
}

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;
    const primaryAction = auth.user ? dashboard() : register();
    const primaryLabel = auth.user ? 'Dashboard' : 'Get Started';

    return (
        <div className="flex min-h-svh flex-col bg-[#f7f9fd] font-['Inter'] text-[#181c1f] antialiased selection:bg-[#0b57d0] selection:text-[#ced9ff]">
            <Head title="Autofaya Mail - Efficient Business Communication">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <nav className="sticky top-0 z-50 w-full border-b border-[#e0e2e0] bg-[#f6f8fc]">
                <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-12">
                    <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">
                        <MaterialIcon className="text-[#0b57d0]" filled>
                            mail
                        </MaterialIcon>
                        Autofaya Mail
                    </div>

                    <div className="hidden items-center gap-2 md:flex">
                        <a
                            className="rounded-lg px-4 py-2 text-sm leading-5 font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900"
                            href="#features"
                        >
                            Features
                        </a>
                        <a
                            className="rounded-lg px-4 py-2 text-sm leading-5 font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900"
                            href="#solutions"
                        >
                            Solutions
                        </a>
                        <a
                            className="rounded-lg px-4 py-2 text-sm leading-5 font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900"
                            href="#pricing"
                        >
                            Pricing
                        </a>
                        <a
                            className="rounded-lg px-4 py-2 text-sm leading-5 font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900"
                            href="#about"
                        >
                            About
                        </a>
                    </div>

                    <div className="flex items-center gap-4">
                        {!auth.user && (
                            <Link
                                className="hidden text-sm font-medium text-[#0b57d0] hover:underline sm:block"
                                href={login()}
                            >
                                Sign In
                            </Link>
                        )}
                        <Link
                            className="rounded-full bg-[#0b57d0] px-5 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:opacity-80 active:scale-95"
                            href={primaryAction}
                        >
                            {primaryLabel}
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="relative flex w-full grow flex-col items-center overflow-hidden">
                <div className="pointer-events-none absolute top-[-10%] left-[-10%] -z-10 h-[50%] w-[50%] rounded-full bg-[#c0e5fd] opacity-30 blur-3xl" />
                <div className="pointer-events-none absolute top-[20%] right-[-5%] -z-10 h-[40%] w-[40%] rounded-full bg-[#dae2ff] opacity-20 blur-3xl" />

                <section className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-6 pt-24 pb-16 text-center md:px-12 md:pt-32 md:pb-24">
                    <h1 className="mb-6 max-w-4xl text-[28px] leading-9 font-bold tracking-tight text-[#181c1f] lg:text-[48px] lg:leading-[56px]">
                        The future of efficient{' '}
                        <br className="hidden md:block" />
                        <span className="text-[#0041a2]">
                            business communication
                        </span>
                    </h1>

                    <p className="mb-10 max-w-2xl text-base leading-6 text-[#424654] md:text-lg md:leading-7">
                        Streamline your inbox, automate scheduling, and
                        collaborate seamlessly. Designed for teams who value
                        clarity, speed, and uncompromising security.
                    </p>

                    <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
                        <Link
                            className="flex items-center justify-center gap-2 rounded-full bg-[#0041a2] px-8 py-3.5 text-sm leading-5 font-medium text-white shadow-sm transition-colors hover:bg-[#0040a1]"
                            href={primaryAction}
                        >
                            {primaryLabel}
                            <MaterialIcon className="text-[18px]">
                                arrow_forward
                            </MaterialIcon>
                        </Link>
                        <a
                            className="flex items-center justify-center gap-2 rounded-full border border-[#c3c6d6] bg-[#f7f9fd] px-8 py-3.5 text-sm leading-5 font-medium text-[#0041a2] transition-colors hover:bg-[#f2f4f8]"
                            href="#features"
                        >
                            <MaterialIcon className="text-[18px]">
                                play_circle
                            </MaterialIcon>
                            Watch Demo
                        </a>
                    </div>

                    <div className="mt-20 grid w-full auto-rows-[240px] grid-cols-1 gap-4 md:auto-rows-[320px] md:grid-cols-12">
                        <div className="relative flex flex-col overflow-hidden rounded-xl border border-[#e0e3e6] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:col-span-8">
                            <div className="flex h-12 items-center gap-2 border-b border-[#e0e3e6] bg-[#f2f4f8]/50 px-4 backdrop-blur-sm">
                                <div className="flex gap-1.5">
                                    <div className="h-3 w-3 rounded-full bg-[#c3c6d6]/50" />
                                    <div className="h-3 w-3 rounded-full bg-[#c3c6d6]/50" />
                                    <div className="h-3 w-3 rounded-full bg-[#c3c6d6]/50" />
                                </div>
                                <div className="ml-4 h-6 w-48 rounded-md bg-[#e0e3e6]/50" />
                            </div>
                            <div
                                className="relative grow bg-cover bg-center p-6"
                                style={{
                                    backgroundImage: `url('${previewImage}')`,
                                }}
                            >
                                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]" />
                                <div className="relative z-10 max-w-sm rounded-lg border border-white/50 bg-white/70 p-4 text-left shadow-sm backdrop-blur-xl">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0b57d0] text-[#ced9ff]">
                                            <MaterialIcon className="text-[16px]">
                                                smart_toy
                                            </MaterialIcon>
                                        </div>
                                        <span className="text-base leading-6 font-medium text-[#181c1f]">
                                            AI Smart Sorting
                                        </span>
                                    </div>
                                    <div className="mb-2 h-2 w-full rounded-full bg-[#e0e3e6]" />
                                    <div className="h-2 w-3/4 rounded-full bg-[#e0e3e6]" />
                                </div>
                            </div>
                        </div>

                        <div className="relative flex flex-col justify-end overflow-hidden rounded-xl border border-[#dae2ff] bg-[#0b57d0] p-8 md:col-span-4">
                            <div className="absolute top-0 right-0 h-32 w-32 translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-10" />
                            <MaterialIcon
                                className="mb-4 text-[48px] text-white"
                                filled
                            >
                                schedule
                            </MaterialIcon>
                            <h3 className="mb-2 text-[22px] leading-7 font-medium text-white">
                                Smart Scheduling
                            </h3>
                            <p className="text-xs leading-4 text-[#b2c5ff]">
                                Automate your meetings directly from your inbox.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="w-full border-y border-[#e0e3e6] bg-white py-12">
                    <div className="mx-auto max-w-7xl px-6 md:px-12">
                        <p className="mb-8 text-center text-[11px] leading-4 font-medium tracking-wider text-[#737785] uppercase">
                            Trusted by innovative teams worldwide
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-8 opacity-60 grayscale transition-all duration-500 hover:grayscale-0 md:gap-16">
                            <div className="flex items-center gap-1 text-xl font-bold">
                                <MaterialIcon>api</MaterialIcon> Acme Corp
                            </div>
                            <div className="flex items-center gap-1 text-xl font-bold">
                                <MaterialIcon>cloud</MaterialIcon> Globex
                            </div>
                            <div className="flex items-center gap-1 text-xl font-bold">
                                <MaterialIcon>bolt</MaterialIcon> Soylent
                            </div>
                            <div className="flex items-center gap-1 text-xl font-bold">
                                <MaterialIcon>eco</MaterialIcon> Initech
                            </div>
                            <div className="hidden items-center gap-1 text-xl font-bold sm:flex">
                                <MaterialIcon>diamond</MaterialIcon> Umbrella
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    id="features"
                    className="mx-auto w-full max-w-7xl px-6 py-24 md:px-12"
                >
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 text-[28px] leading-9 font-semibold text-[#181c1f]">
                            Everything you need to work faster
                        </h2>
                        <p className="mx-auto max-w-2xl text-sm leading-5 text-[#424654]">
                            Built on a foundation of speed and reliability,
                            Autofaya Mail provides the tools you need to manage
                            communication at scale.
                        </p>
                    </div>

                    <div className="grid auto-rows-[minmax(250px,auto)] grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="group relative flex flex-col overflow-hidden rounded-xl border border-[#e0e3e6] bg-white p-8 shadow-sm transition-colors hover:border-[#c3c6d6] md:col-span-1">
                            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#f7f9fd] to-[#f2f4f8] opacity-50" />
                            <div className="relative z-10 grow">
                                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#eceef2] text-[#0041a2] transition-transform group-hover:scale-110">
                                    <MaterialIcon filled>
                                        shield_lock
                                    </MaterialIcon>
                                </div>
                                <h3 className="mb-3 text-base leading-6 font-medium text-[#181c1f]">
                                    Enterprise Security
                                </h3>
                                <p className="text-xs leading-relaxed text-[#424654]">
                                    End-to-end encryption and advanced threat
                                    protection keep your company data secure,
                                    compliant, and private.
                                </p>
                            </div>
                        </div>

                        <div
                            id="solutions"
                            className="group relative flex flex-col gap-8 overflow-hidden rounded-xl border border-[#e0e3e6] bg-white p-8 shadow-sm transition-colors hover:border-[#c3c6d6] md:col-span-2 md:flex-row"
                        >
                            <div className="absolute top-0 right-0 -z-10 h-64 w-64 rounded-full bg-[#c0e5fd] opacity-20 blur-3xl transition-opacity group-hover:opacity-40" />
                            <div className="relative z-10 flex flex-1 flex-col justify-center">
                                <div className="mb-4 inline-flex items-center gap-1.5 text-[11px] leading-4 font-medium text-[#0041a2]">
                                    <MaterialIcon className="text-[16px]">
                                        auto_awesome
                                    </MaterialIcon>
                                    AI-Powered
                                </div>
                                <h3 className="mb-3 text-[22px] leading-7 font-medium text-[#181c1f]">
                                    Intelligent Scheduling
                                </h3>
                                <p className="mb-6 text-xs leading-relaxed text-[#424654]">
                                    Our AI analyzes your communication patterns
                                    to suggest the optimal time to send emails
                                    for maximum open rates, completely
                                    hands-free.
                                </p>
                                <a
                                    className="flex w-fit items-center gap-1 text-sm leading-5 font-medium text-[#0041a2] hover:underline"
                                    href="#pricing"
                                >
                                    Explore Scheduling
                                    <MaterialIcon className="text-[16px]">
                                        arrow_forward
                                    </MaterialIcon>
                                </a>
                            </div>

                            <div className="relative flex flex-1 items-center justify-center rounded-lg border border-[#e0e3e6] bg-[#f7f9fd] p-4 shadow-inner">
                                <div className="w-full space-y-3">
                                    <div className="flex h-10 w-full items-center gap-3 rounded border border-[#e0e3e6] bg-white px-3 shadow-sm">
                                        <MaterialIcon className="text-[16px] text-[#737785]">
                                            mail
                                        </MaterialIcon>
                                        <div className="h-2 w-1/3 rounded bg-[#e0e3e6]" />
                                        <div className="ml-auto rounded bg-[#dae2ff]/20 px-2 py-0.5 text-xs text-[#0041a2]">
                                            Tomorrow, 9 AM
                                        </div>
                                    </div>
                                    <div className="flex h-10 w-full items-center gap-3 rounded border border-[#e0e3e6] bg-white px-3 opacity-70 shadow-sm">
                                        <MaterialIcon className="text-[16px] text-[#737785]">
                                            mail
                                        </MaterialIcon>
                                        <div className="h-2 w-1/2 rounded bg-[#e0e3e6]" />
                                        <div className="ml-auto rounded bg-[#e0e3e6]/50 px-2 py-0.5 text-xs text-[#737785]">
                                            Friday, 2 PM
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-12 rounded-xl border border-[#e0e3e6] bg-white p-8 shadow-sm transition-colors hover:border-[#c3c6d6] md:col-span-3 md:flex-row">
                            <div className="order-2 flex-1 md:order-1">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 rounded-lg border border-white/50 bg-white/70 p-4 backdrop-blur-xl">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#a83b00] text-xs font-bold text-white">
                                            JD
                                        </div>
                                        <div className="text-[11px] leading-4 font-medium text-[#181c1f]">
                                            John Doe added a comment
                                        </div>
                                    </div>
                                    <div className="flex translate-y-4 items-center gap-3 rounded-lg border border-white/50 bg-white/70 p-4 backdrop-blur-xl">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3f6377] text-xs font-bold text-white">
                                            AS
                                        </div>
                                        <div className="text-[11px] leading-4 font-medium text-[#181c1f]">
                                            Assigned to Alice
                                        </div>
                                    </div>
                                    <div className="col-span-2 flex items-center gap-3 rounded-lg border border-white/50 bg-white/70 p-4 backdrop-blur-xl">
                                        <MaterialIcon className="text-[#0041a2]">
                                            forum
                                        </MaterialIcon>
                                        <div className="text-[11px] leading-4 font-medium text-[#181c1f]">
                                            Discussing draft: Q3 Report Update
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="order-1 flex-1 md:order-2">
                                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#eceef2] text-[#0041a2]">
                                    <MaterialIcon filled>group</MaterialIcon>
                                </div>
                                <h3 className="mb-3 text-[22px] leading-7 font-medium text-[#181c1f]">
                                    Seamless Collaboration
                                </h3>
                                <p className="text-sm leading-relaxed text-[#424654]">
                                    Turn emails into actionable tasks. Mention
                                    teammates, share drafts securely, and
                                    resolve threads without ever leaving your
                                    inbox.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    id="pricing"
                    className="relative w-full overflow-hidden border-y border-[#e0e3e6] bg-[#f2f4f8] py-20"
                >
                    <div className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-[#dae2ff] opacity-30 blur-[100px]" />
                    <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
                        <h2 className="mb-6 text-[28px] leading-9 font-bold text-[#181c1f]">
                            Ready to transform your inbox?
                        </h2>
                        <p className="mb-10 text-sm leading-5 text-[#424654]">
                            Join thousands of professionals who have reclaimed
                            their time with Autofaya Mail. Start your 14-day
                            free trial today, no credit card required.
                        </p>
                        <div className="flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
                            <Link
                                className="flex items-center justify-center gap-2 rounded-full bg-[#0041a2] px-8 py-4 text-sm leading-5 font-medium text-white shadow-md transition-colors hover:bg-[#0040a1]"
                                href={primaryAction}
                            >
                                {auth.user
                                    ? 'Go to dashboard'
                                    : 'Sign up for a free trial'}
                                <MaterialIcon className="text-[18px]">
                                    arrow_forward
                                </MaterialIcon>
                            </Link>
                        </div>
                        <p className="mt-6 text-[11px] leading-4 font-medium text-[#737785]">
                            Free 14-day trial - Cancel anytime - Easy setup
                        </p>
                    </div>
                </section>
            </main>

            <footer
                id="about"
                className="mt-auto w-full border-t border-[#e0e2e0] bg-white text-sm"
            >
                <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 md:flex-row md:px-12">
                    <div className="flex flex-col items-center gap-2 md:items-start">
                        <div className="flex items-center gap-2 text-lg font-semibold text-slate-900">
                            <MaterialIcon className="text-[#0b57d0]" filled>
                                mail
                            </MaterialIcon>
                            Autofaya Mail
                        </div>
                        <div className="text-slate-500">
                            &copy; 2024 Autofaya Mail. All rights reserved.
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                        <a
                            className="text-slate-500 transition-all hover:text-slate-700 hover:underline"
                            href="#"
                        >
                            Privacy Policy
                        </a>
                        <a
                            className="text-slate-500 transition-all hover:text-slate-700 hover:underline"
                            href="#"
                        >
                            Terms of Service
                        </a>
                        <a
                            className="text-slate-500 transition-all hover:text-slate-700 hover:underline"
                            href="#"
                        >
                            Contact Us
                        </a>
                    </div>

                    <div className="mt-4 text-xs text-slate-400 opacity-70 md:mt-0">
                        <a
                            className="transition-all hover:text-slate-700 hover:underline"
                            href="#"
                        >
                            made by autofaya.com
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
