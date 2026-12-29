'use client'
import axios from "axios";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const DashboardClient = ({ ownerId }: { ownerId: string }) => {
    const router = useRouter()
    const [businessName, setBusinessName] = useState("");
    const [supportEmail, setSupportEmail] = useState("");
    const [knowledge, setKnowledge] = useState("");
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);
    const handleSettings = async () => {
        try {
            setLoading(true)
            const result = await axios.post("api/settings", {
                ownerId, businessName, supportEmail, knowledge
            })
            console.log(result.data)
            setLoading(false)
            setSaved(true)
            setTimeout(() => setSaved(false), 3000)
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("API Error:", error.response?.data);
            } else {
                console.log(error);
            }
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        if (ownerId) {
            const handleGetDetils = async () => {
                try {
                    const result = await axios.post("/api/settings/get", { ownerId })
                    setBusinessName(result.data.businessName)
                    setSupportEmail(result.data.supportEmail)
                    setKnowledge(result.data.knowledge)
                } catch (error) {
                    if (axios.isAxiosError(error)) {
                        console.log("API Error:", error.response?.data);
                    } else {
                        console.log(error);
                    }
                }
            }
            handleGetDetils();
        }
    }, [ownerId])

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <motion.nav
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className='fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-200'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between'>
                    <div onClick={() => router.push("/")}
                        className='text-lg font-semibold tracking-tight cursor-pointer'>Support<span className='text-zinc-400'>AI</span></div>

                    <button onClick={() => router.push("/embed")}
                        className='px-3 sm:px-4 py-2 rounded-lg border border-zinc-300 text-sm
                    hover:bg-zinc-100 transition whitespace-nowrap'
                    >Embed Chatbot</button>
                </div>
            </motion.nav>

            <div className="flex justify-center px-4 sm:px-6 py-8 sm:py-14 mt-20">
                <motion.div
                    className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-5 sm:p-8 md:p-10">
                    <div>
                        <h1 className="text-xl sm:text-2xl font-semibold">Chatbot Settings</h1>
                        <p className="text-zinc-500 mt-1 text-sm sm:text-base">Manage your AI chatbot knowledge and business details.</p>
                    </div>

                    <div className="mt-8 sm:mt-10">
                        <h2 className="text-lg font-medium mb-4">Business Details</h2>
                        <div className="space-y-4">
                            <input type="text"
                                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm
                            focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-zinc-400"
                                placeholder="Business Name"
                                onChange={(e) => setBusinessName(e.target.value)}
                                value={businessName} />

                            <input type="text"
                                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm
                            focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-zinc-400"
                                placeholder="Support Email"
                                onChange={(e) => setSupportEmail(e.target.value)}
                                value={supportEmail} />
                        </div>
                    </div>

                    <div className="mt-8 sm:mt-10">
                        <h2 className="text-lg font-medium mb-4">Knowledge Base</h2>
                        <p className="text-sm text-zinc-500 mb-4">Add FAQs, policies, delivery info, refunds, etc.</p>
                        <div className="space-y-4">
                            <textarea onChange={(e) => setKnowledge(e.target.value)}
                                value={knowledge}
                                className="w-full min-h-[180px] sm:min-h-[220px] rounded-xl border border-zinc-300 px-4 py-3 text-sm
                            focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-zinc-400 resize-y" placeholder={`Example: 
• Refund policy: 7 days return available
• Delivery time: 3-5 business days
• Cash on Delivery available
• Support hours: 10 AM - 6 PM`} />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 mt-8 sm:mt-10">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={loading}
                            onClick={handleSettings}
                            className="px-7 py-3 rounded-xl bg-black text-white text-sm font-medium
                            hover:bg-zinc-800 transition disabled:opacity-60 w-full sm:w-auto">
                            {loading ? "Saving..." : "Save"}
                        </motion.button>

                        {saved && <motion.span
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm font-medium text-emerald-600"
                        >✓ Settings saved</motion.span>}
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default DashboardClient
