import { Form, Head, Link } from '@inertiajs/react';
import { ChevronDown, Mail } from 'lucide-react';
import InputError from '@/components/input-error';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

function FloatingField({
    id,
    name,
    label,
    type = 'text',
    autoComplete,
    tabIndex,
    autoFocus = false,
    error,
}: {
    id: string;
    name: string;
    label: string;
    type?: string;
    autoComplete: string;
    tabIndex: number;
    autoFocus?: boolean;
    error?: string;
}) {
    return (
        <div className="flex flex-col gap-2">
            <div className="relative">
                <input
                    id={id}
                    type={type}
                    name={name}
                    required
                    autoFocus={autoFocus}
                    tabIndex={tabIndex}
                    autoComplete={autoComplete}
                    placeholder=" "
                    aria-invalid={error ? 'true' : undefined}
                    className="peer w-full rounded-lg border border-[#c3c6d6] bg-[#f7f9fd] px-4 py-4 text-sm leading-5 text-[#181c1f] transition-colors outline-none focus:border-[#0041a2] focus:ring-1 focus:ring-[#0041a2]"
                />
                <label
                    htmlFor={id}
                    className="absolute top-4 left-4 cursor-text bg-white text-sm leading-5 text-[#424654] transition-all peer-not-placeholder-shown:-top-2 peer-not-placeholder-shown:px-1 peer-not-placeholder-shown:text-xs peer-focus:-top-2 peer-focus:px-1 peer-focus:text-xs peer-focus:text-[#0041a2]"
                >
                    {label}
                </label>
            </div>
            <InputError message={error} />
        </div>
    );
}

export default function Register() {
    return (
        <div className="flex min-h-svh flex-col justify-between bg-[#f7f9fd] font-sans text-[#181c1f] antialiased">
            <Head title="Register" />

            <main className="flex grow items-center justify-center p-4 md:p-6">
                <section className="flex w-full max-w-[450px] flex-col items-center rounded-xl border border-[#c3c6d6] bg-white p-8">
                    <div className="mb-6 flex items-center justify-center text-[#0041a2]">
                        <Mail
                            aria-hidden="true"
                            className="size-12 text-[#0041a2]"
                            strokeWidth={2.25}
                        />
                    </div>

                    <div className="mb-8 w-full text-center">
                        <h1 className="mb-2 text-[28px] leading-9 font-semibold text-[#181c1f]">
                            Create account
                        </h1>
                        <p className="text-sm leading-5 text-[#424654]">
                            to start using Autofaya Mail
                        </p>
                    </div>

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password', 'password_confirmation']}
                        disableWhileProcessing
                        className="flex w-full flex-col gap-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="flex flex-col gap-6">
                                    <FloatingField
                                        id="name"
                                        name="name"
                                        label="Full name"
                                        autoComplete="name"
                                        tabIndex={1}
                                        autoFocus
                                        error={errors.name}
                                    />

                                    <FloatingField
                                        id="organization_name"
                                        name="organization_name"
                                        label="Organization name"
                                        autoComplete="organization"
                                        tabIndex={2}
                                        error={errors.organization_name}
                                    />

                                    <FloatingField
                                        id="email"
                                        name="email"
                                        label="Email address"
                                        type="email"
                                        autoComplete="email"
                                        tabIndex={3}
                                        error={errors.email}
                                    />

                                    <FloatingField
                                        id="password"
                                        name="password"
                                        label="Create a password"
                                        type="password"
                                        autoComplete="new-password"
                                        tabIndex={4}
                                        error={errors.password}
                                    />

                                    <FloatingField
                                        id="password_confirmation"
                                        name="password_confirmation"
                                        label="Confirm your password"
                                        type="password"
                                        autoComplete="new-password"
                                        tabIndex={5}
                                        error={errors.password_confirmation}
                                    />
                                </div>

                                <div className="mt-2 flex items-center justify-between gap-4">
                                    <Link
                                        href={login()}
                                        className="text-sm leading-5 font-medium text-[#0041a2] transition-colors hover:text-[#0040a1]"
                                        tabIndex={7}
                                    >
                                        Sign in instead
                                    </Link>

                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0041a2] px-6 py-4 text-sm leading-5 font-medium text-white shadow-sm transition-colors hover:bg-[#0040a1] active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
                                        tabIndex={6}
                                        disabled={processing}
                                        data-test="register-user-button"
                                    >
                                        {processing && <Spinner />}
                                        Create
                                    </button>
                                </div>
                            </>
                        )}
                    </Form>

                    <div className="mt-8 flex w-full flex-col gap-4">
                        <p className="text-center text-xs leading-4 text-[#424654]">
                            Autofaya Mail helps your team manage business
                            messages, schedules, and collaboration in one calm
                            workspace.
                        </p>
                        <a
                            className="text-center text-sm leading-5 font-medium text-[#0041a2] transition-colors hover:text-[#0040a1]"
                            href="/#features"
                        >
                            Learn more
                        </a>
                    </div>
                </section>
            </main>

            <footer className="flex w-full flex-col gap-4 p-4 text-xs leading-4 text-[#424654] md:flex-row md:items-center md:justify-between">
                <button
                    type="button"
                    className="flex items-center gap-1 self-start rounded px-2 py-1 transition-colors hover:bg-[#e0e3e6]"
                >
                    English (United States)
                    <ChevronDown aria-hidden="true" className="size-4" />
                </button>

                <div className="flex flex-wrap items-center gap-4 md:gap-6">
                    <a
                        className="rounded px-2 py-1 transition-colors hover:bg-[#e0e3e6]"
                        href="#"
                    >
                        Help
                    </a>
                    <a
                        className="rounded px-2 py-1 transition-colors hover:bg-[#e0e3e6]"
                        href="#"
                    >
                        Privacy
                    </a>
                    <a
                        className="rounded px-2 py-1 transition-colors hover:bg-[#e0e3e6]"
                        href="#"
                    >
                        Terms
                    </a>
                    <span className="hidden px-2 py-1 text-[#737785] md:inline">
                        made by autofaya.com
                    </span>
                </div>
            </footer>

            <div className="w-full p-4 pt-0 pb-6 text-center text-xs leading-4 text-[#737785] md:hidden">
                made by autofaya.com
            </div>
        </div>
    );
}

Register.layout = () => null;
