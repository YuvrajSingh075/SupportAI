'use client'
import { AnimatePresence, motion } from "motion/react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const HomeClient = ({ email }: { email: string }) => {

    const firstletter = email ? email[0].toUpperCase() : ""
    const [open, setOpen] = useState(false)

    const popupRef = useRef<HTMLDivElement>(null)
    const handleSignOut = async (e: React.MouseEvent) => {
        e.preventDefault()
        try {
            await signOut()
        } catch (error) {
            console.log(error)
        }
    }

    const feautres = [
        {
            title: "Plug & Play",
            desc: "Add the chatbot to your site with a single script tag."
        },
        {
            title: "Admin Controlled",
            desc: "You control exactly what the AI knows and answers."
        },
        {
            title: "Always Online",
            desc: "Your customers get instant support 24/7."
        }
    ]
    useEffect(() => {
        const handler = (event: MouseEvent) => {
            if (
                popupRef.current &&
                !popupRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }

        }
        document.addEventListener("mousedown", handler)
        return () => {
            document.removeEventListener("mousedown", handler)
        }
    }, [])

    const router = useRouter()
    return (
        <div className='min-h-screen bg-gradient-to-br from-white to-zinc-50 text-zinc-900 overflow-x-hidden'>
            <motion.nav
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className='fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-200'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between'>
                    <div className='text-lg font-semibold tracking-tight'>Support<span className='text-zinc-400'>AI</span></div>
                    {email ? <div className="relative" ref={popupRef} >
                        <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center 
                    font-semibold hover:scale-105 transition"
                            onClick={() => setOpen(prev => !prev)}>
                            {firstletter}
                        </button>

                        <AnimatePresence>
                            {open && (
                                <motion.div
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 6 }}
                                    className="absolute right-0 mt-3 w-44 bg-white rounded-xl border border-zinc-200 shadow-lg overflow-hidden">
                                    <button onClick={() => { setOpen(false); router.push("/dashboard") }}
                                        className="w-full text-left px-4 py-3 text-sm hover:bg-zinc-100">Dashboard</button>
                                    <button onClick={handleSignOut}
                                        className="w-full text-left text-red-600 px-4 py-3 text-sm hover:bg-zinc-100"
                                    >Logout</button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div> : <button onClick={() => router.push("/login")}
                        className='px-5 py-2 rounded-full bg-black text-white text-sm font-medium
                hover:bg-zinc-800 transition disabled:opacity-60 flex items-center gap-2'
                    >Login</button>}
                </div>
            </motion.nav>

            <section className='pt-28 sm:pt-36 pb-20 sm:pb-28 px-4 sm:px-6'>
                <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center'>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <h1 className='text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight'>
                            AI Customer Support <br />
                            Built for Modern Websites
                        </h1>
                        <p className='mt-5 sm:mt-6 text-base sm:text-lg text-zinc-600 max-w-xl'>
                            Add a powerful AI chatbot to your website in minutes.
                            Let your customers get instant answers using your own business knowledge.
                        </p>
                        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10'>
                            {email ? <button onClick={() => router.push("/dashboard")}
                                className='px-7 py-3 rounded-xl bg-black text-white font-medium text-center
                            hover:bg-zinc-800 transition disabled:opacity-60'>Go to Dashboard</button> :
                                <button onClick={() => router.push("/register")}
                                    className='px-7 py-3 rounded-xl bg-black text-white font-medium text-center
                            hover:bg-zinc-800 transition disabled:opacity-60'>Get Started</button>}
                            <a href="#feature"
                                className='px-7 py-3 rounded-xl border border-zinc-300 text-zinc-700 text-center
                            hover:bg-zinc-100 transition'>Learn More</a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className='relative'
                    >
                        <div className='rounded-2xl bg-white shadow-2xl border border-zinc-200 p-5 sm:p-6'>
                            <div className='text-sm text-zinc-500 mb-3'>Live Chat Preview</div>
                            <div className='space-y-3'>
                                <div className='bg-zinc-900 text-white rounded-lg px-4 py-2 text-sm ml-auto w-fit max-w-[85%]'>Do you offer cash on delivery?</div>
                                <div className='bg-zinc-100 rounded-lg px-4 py-2 text-sm w-fit max-w-[85%]'>Yes, Cash on Delivery is available.</div>
                            </div>
                            <motion.div
                                animate={{ y: [0, -12, 0] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                className='absolute -bottom-5 -right-2 sm:-bottom-6 sm:-right-6 
                        w-12 h-12 sm:w-14 sm:h-14 rounded-full
                        bg-black text-white
                        flex items-center justify-center
                        shadow-xl'>
                                🗨️
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section id="feature"
                className='bg-zinc-50 px-4 sm:px-6 py-20 sm:py-28 border-t border-zinc-200'>
                <div className="max-w-6xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-2xl sm:text-3xl font-semibold text-center">
                        Why businesses choose SupportAI
                    </motion.h2>

                    <div className="mt-10 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                        {feautres.map((feature, index) => (
                            <motion.div key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-zinc-200">

                                <h3 className="text-lg font-medium">{feature.title}</h3>
                                <p className="mt-3 text-zinc-600 text-sm leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <footer className="py-8 sm:py-10 px-4 text-center text-sm text-zinc-500">
                &copy; {new Date().getFullYear()} SupportAI. All rights reserved.
            </footer>
        </div>
    )
}

export default HomeClient