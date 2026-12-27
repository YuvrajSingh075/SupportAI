'use client'
import axios from "axios";
import { motion } from "motion/react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import {
    FiAlertCircle,
    FiArrowLeft,
    FiArrowRight,
    FiEye,
    FiEyeOff,
    FiLoader,
    FiLock,
    FiMail,
    FiMessageSquare,
    FiUser,
} from "react-icons/fi";

type AuthMode = "login" | "register";

const inputClass =
    "w-full rounded-xl border border-zinc-300 bg-white py-3 pl-11 pr-4 text-sm text-zinc-900 " +
    "placeholder:text-zinc-400 transition focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10";

const AuthForm = ({ mode }: { mode: AuthMode }) => {
    const isLogin = mode === "login";
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isLogin) {
                const result = await signIn("credentials", {
                    email,
                    password,
                    redirect: false,
                    callbackUrl: "/",
                });

                if (result?.error) {
                    setError("Invalid email or password. Please try again.");
                    return;
                }
            } else {
                await axios.post("/api/auth/register", { name, email, password });

                const result = await signIn("credentials", {
                    email,
                    password,
                    redirect: false,
                    callbackUrl: "/",
                });

                if (result?.error) {
                    setError("Account created. Please sign in to continue.");
                    router.push("/login");
                    return;
                }
            }

            router.push("/");
            router.refresh();
        } catch (err) {
            if (axios.isAxiosError(err)) {
                setError(err.response?.data?.message || "Something went wrong. Please try again.");
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogle = async () => {
        setError("");
        setGoogleLoading(true);
        try {
            await signIn("google", { callbackUrl: "/" });
        } catch {
            setError("Could not connect to Google. Please try again.");
            setGoogleLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-zinc-50 text-zinc-900 overflow-x-hidden">
            <motion.nav
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-200"
            >
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="text-lg font-semibold tracking-tight">
                        Support<span className="text-zinc-400">AI</span>
                    </Link>
                    <Link
                        href="/"
                        className="flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Back to home
                    </Link>
                </div>
            </motion.nav>

            <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-16">
                <div className="w-full max-w-md">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="w-full rounded-2xl bg-white shadow-xl border border-zinc-200 p-8 sm:p-10"
                    >
                        <div className="mb-8">
                            <div className="w-11 h-11 rounded-xl bg-zinc-900 text-white flex items-center justify-center mb-5">
                                <FiMessageSquare className="w-5 h-5" />
                            </div>
                            <h1 className="text-2xl font-semibold tracking-tight">
                                {isLogin ? "Welcome back" : "Create your account"}
                            </h1>
                            <p className="mt-1.5 text-sm text-zinc-500">
                                {isLogin
                                    ? "Sign in to manage your chatbot and knowledge base."
                                    : "Start building your AI support assistant in minutes."}
                            </p>
                        </div>

                        {error && (
                            <div
                                role="alert"
                                aria-live="polite"
                                className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                            >
                                <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>{error}</span>
                            </div>
                        )}

                        <form className="space-y-5" onSubmit={handleSubmit}>
                            {!isLogin && (
                                <div>
                                    <label htmlFor="name" className="block mb-1.5 text-sm font-medium">
                                        Name
                                    </label>
                                    <div className="relative">
                                        <FiUser className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                                        <input
                                            id="name"
                                            type="text"
                                            autoComplete="name"
                                            className={inputClass}
                                            placeholder="Enter your name"
                                            onChange={(e) => setName(e.target.value)}
                                            value={name}
                                            required
                                            disabled={loading}
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label htmlFor="email" className="block mb-1.5 text-sm font-medium">
                                    Email
                                </label>
                                <div className="relative">
                                    <FiMail className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        className={inputClass}
                                        placeholder="Enter your email"
                                        onChange={(e) => setEmail(e.target.value)}
                                        value={email}
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block mb-1.5 text-sm font-medium">
                                    Password
                                </label>
                                <div className="relative">
                                    <FiLock className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete={isLogin ? "current-password" : "new-password"}
                                        minLength={isLogin ? undefined : 6}
                                        className={`${inputClass} pr-11`}
                                        placeholder={isLogin ? "Enter your password" : "At least 6 characters"}
                                        onChange={(e) => setPassword(e.target.value)}
                                        value={password}
                                        required
                                        disabled={loading}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-900 transition"
                                    >
                                        {showPassword ? (
                                            <FiEyeOff className="w-4 h-4" />
                                        ) : (
                                            <FiEye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || googleLoading}
                                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-black text-white text-sm font-medium hover:bg-zinc-800 transition disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <FiLoader className="w-4 h-4 animate-spin" />
                                        {isLogin ? "Signing in..." : "Creating account..."}
                                    </>
                                ) : (
                                    <>
                                        {isLogin ? "Sign in" : "Create account"}
                                        <FiArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>

                        <p className="mt-6 text-center text-sm text-zinc-500">
                            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                            <Link
                                href={isLogin ? "/register" : "/login"}
                                className="font-medium text-zinc-900 hover:underline underline-offset-4"
                            >
                                {isLogin ? "Create one" : "Sign in"}
                            </Link>
                        </p>

                        <div className="flex items-center gap-3 my-6">
                            <hr className="grow border-zinc-200" />
                            <span className="text-xs text-zinc-400">OR</span>
                            <hr className="grow border-zinc-200" />
                        </div>

                        <button
                            type="button"
                            disabled={loading || googleLoading}
                            onClick={handleGoogle}
                            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border border-zinc-300 bg-white text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition disabled:opacity-60"
                        >
                            {googleLoading ? (
                                <FiLoader className="w-4 h-4 animate-spin" />
                            ) : (
                                <FcGoogle className="w-5 h-5" />
                            )}
                            <span>{isLogin ? "Continue with Google" : "Sign up with Google"}</span>
                        </button>

                        <p className="mt-6 text-center text-xs text-zinc-400">
                            By continuing, you agree to our terms of service and privacy policy.
                        </p>
                    </motion.div>
                </div>
            </main>

            <footer className="py-6 text-center text-sm text-zinc-500">
                &copy; SupportAI. All rights reserved.
            </footer>
        </div>
    );
};

export default AuthForm;
