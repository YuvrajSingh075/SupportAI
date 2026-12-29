'use client'
import { motion } from "motion/react"
import { useRouter } from "next/navigation"
import { useState } from "react"

const EmbedClient = ({ ownerId }: { ownerId: string }) => {
    const router = useRouter()
    const embedCode = `
    <script 
        src="${process.env.NEXT_PUBLIC_APP_URL}/chatBot.js" 
        data-owner-id="${ownerId}">
    </script>`
    const [copied, setCopied] = useState(false);

    const copyCode = () => {
        navigator.clipboard.writeText(embedCode)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }
    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <div className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-zinc-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                    <div className="text-lg font-semibold cursor-pointer whitespace-nowrap"
                        onClick={() => router.push("/")}>
                        Support <span className="text-zinc-400">AI</span>
                    </div>
                    <button onClick={() => router.push("/dashboard")}
                        className="px-3 sm:px-4 py-2 rounded-lg border border-zinc-300 text-sm hover:bg-zinc-100 transition whitespace-nowrap"
                    >Back to Dashboard</button>
                </div>
            </div>
            <div className="flex justify-center px-4 sm:px-6 py-8 sm:py-14">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-5 sm:p-8 md:p-10"
                >
                    <h1 className="text-xl sm:text-2xl font-semibold mb-2">Embed Chatbot</h1>
                    <p className="text-sm sm:text-base text-zinc-600">Copy and paste this code before <code className="px-1 py-0.5 rounded bg-zinc-100">&lt;/body&gt;</code></p>
                    <div className="relative bg-zinc-900 text-zinc-100 rounded-xl p-4 sm:p-5 text-sm font-mono mt-6 mb-8 sm:mb-10">
                        <pre className="overflow-x-auto whitespace-pre-wrap break-all pr-16">{embedCode}</pre>
                        <button onClick={copyCode}
                            className="absolute top-3 right-3 bg-white text-zinc-900 text-xs
                    font-medium px-3 py-1.5 rounded-lg hover:bg-zinc-200 transition">
                            {copied ? "Copied ✓" : "Copy"}
                        </button>
                    </div>
                    <ol className="space-y-3 text-sm text-zinc-600 list-decimal list-inside">
                        <li>Copy the embed script</li>
                        <li>Paste it before the closing body tag</li>
                        <li>Reload your website</li>
                    </ol>

                    <div className="mt-10 sm:mt-14">
                        <h2 className="text-lg font-medium mb-2">Live Preview</h2>
                        <p className="text-sm text-zinc-500 mb-6">This is how the chatbot will appear on your website.</p>

                        <div className="rounded-xl border border-zinc-200 bg-white shadow-md overflow-hidden">
                            <div className="flex items-center gap-2 px-4 h-9 bg-zinc-100 border-b border-zinc-200">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                <span className="ml-3 sm:ml-4 text-xs text-zinc-500 truncate">your-website.com</span>
                            </div>
                            <div className="relative min-h-[280px] sm:h-72 p-4 sm:p-6 text-zinc-400 text-sm">
                                <span className="hidden sm:inline">Your website goes here</span>
                                <span className="sm:hidden">Your website</span>

                                <div className="absolute bottom-20 sm:bottom-24 right-3 sm:right-6 w-[calc(100%-1.5rem)] max-w-[260px] bg-white rounded-xl shadow-xl border border-zinc-200 overflow-hidden">
                                    <div className="bg-black text-white text-xs px-3 py-2 flex justify-between items-center">
                                        <span>Customer Support</span>
                                        <span className="text-zinc-300">×</span>
                                    </div>
                                    <div className="p-3 space-y-2 bg-zinc-50">
                                        <div className="bg-zinc-200 text-zinc-800 text-xs px-3 py-2 rounded-lg w-fit max-w-[90%]">
                                            Hi! How can I help you?
                                        </div>
                                        <div className="bg-black text-white text-xs px-3 py-2 rounded-lg ml-auto w-fit max-w-[90%]">
                                            What is the return policy?
                                        </div>
                                    </div>
                                </div>
                                <motion.div 
                                animate={{y: [0, -8, 0]}}
                                transition={{repeat: Infinity, duration: 3}}
                                className="absolute bottom-4 sm:bottom-6 right-3 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full
                                bg-black text-white flex items-center justify-center shadow-2xl cursor-pointer text-lg">
                                    🗨️
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default EmbedClient
