import { Form, Head, Link } from '@inertiajs/react';
import { ChevronDown, Mail } from 'lucide-react';
import InputError from '@/components/input-error';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({
    status,
    canResetPassword,
    canRegister,
}: Props) {
    return (
        <div className="flex min-h-svh flex-col justify-between bg-[#f7f9fd] font-sans text-[#181c1f] antialiased">
            <Head title="Log in" />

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
                            Sign in
                        </h1>
                        <p className="text-sm leading-5 text-[#424654]">
                            to continue to Autofaya Mail
                        </p>
                    </div>

                    {status && (
                        <div className="mb-6 w-full rounded-lg border border-[#a7cbe3] bg-[#c3e7ff] px-4 py-3 text-sm leading-5 text-[#001e2c]">
                            {status}
                        </div>
                    )}

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password']}
                        className="flex w-full flex-col gap-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="flex flex-col gap-6">
                                    <div className="flex flex-col gap-2">
                                        <div className="relative">
                                            <input
                                                id="email"
                                                type="email"
                                                name="email"
                                                required
                                                autoFocus
                                                tabIndex={1}
                                                autoComplete="email"
                                                placeholder=" "
                                                aria-invalid={
                                                    errors.email
                                                        ? 'true'
                                                        : undefined
                                                }
                                                className="peer w-full rounded-lg border border-[#c3c6d6] bg-[#f7f9fd] px-4 py-4 text-sm leading-5 text-[#181c1f] transition-colors outline-none focus:border-[#0041a2] focus:ring-1 focus:ring-[#0041a2]"
                                            />
                                            <label
                                                htmlFor="email"
                                                className="absolute top-4 left-4 cursor-text bg-white text-sm leading-5 text-[#424654] transition-all peer-not-placeholder-shown:-top-2 peer-not-placeholder-shown:px-1 peer-not-placeholder-shown:text-xs peer-focus:-top-2 peer-focus:px-1 peer-focus:text-xs peer-focus:text-[#0041a2]"
                                            >
                                                Email or phone
                                            </label>
                                        </div>
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <div className="relative">
                                            <input
                                                id="password"
                                                type="password"
                                                name="password"
                                                required
                                                tabIndex={2}
                                                autoComplete="current-password"
                                                placeholder=" "
                                                aria-invalid={
                                                    errors.password
                                                        ? 'true'
                                                        : undefined
                                                }
                                                className="peer w-full rounded-lg border border-[#c3c6d6] bg-[#f7f9fd] px-4 py-4 text-sm leading-5 text-[#181c1f] transition-colors outline-none focus:border-[#0041a2] focus:ring-1 focus:ring-[#0041a2]"
                                            />
                                            <label
                                                htmlFor="password"
                                                className="absolute top-4 left-4 cursor-text bg-white text-sm leading-5 text-[#424654] transition-all peer-not-placeholder-shown:-top-2 peer-not-placeholder-shown:px-1 peer-not-placeholder-shown:text-xs peer-focus:-top-2 peer-focus:px-1 peer-focus:text-xs peer-focus:text-[#0041a2]"
                                            >
                                                Enter your password
                                            </label>
                                        </div>
                                        <InputError message={errors.password} />
                                    </div>
                                </div>

                                <div className="mt-2 flex items-center justify-between gap-4">
                                    {canResetPassword ? (
                                        <Link
                                            href={request()}
                                            className="text-sm leading-5 font-medium text-[#0041a2] transition-colors hover:text-[#0040a1]"
                                            tabIndex={4}
                                        >
                                            Forgot password?
                                        </Link>
                                    ) : (
                                        <span />
                                    )}

                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0041a2] px-6 py-4 text-sm leading-5 font-medium text-white shadow-sm transition-colors hover:bg-[#0040a1] active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
                                        tabIndex={3}
                                        disabled={processing}
                                        data-test="login-button"
                                    >
                                        {processing && <Spinner />}
                                        Next
                                    </button>
                                </div>
                            </>
                        )}
                    </Form>

                    <div className="mt-8 flex w-full flex-col gap-4">
                        <p className="text-center text-xs leading-4 text-[#424654]">
                            Not your computer? Use Guest mode to sign in
                            privately.
                        </p>
                        <a
                            className="text-center text-sm leading-5 font-medium text-[#0041a2] transition-colors hover:text-[#0040a1]"
                            href="https://support.google.com/chrome/answer/6130773"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Learn more
                        </a>
                    </div>

                    {canRegister && (
                        <div className="mt-8 flex w-full justify-start">
                            <Link
                                href={register()}
                                className="text-sm leading-5 font-medium text-[#0041a2] transition-colors hover:text-[#0040a1]"
                                tabIndex={5}
                            >
                                Create account
                            </Link>
                        </div>
                    )}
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

Login.layout = () => null;
