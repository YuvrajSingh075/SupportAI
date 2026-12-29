'use client'
import EmbedClient from "@/components/EmbedClient";
import { useSession } from "next-auth/react"

const Page = () => {
    const { data, status } = useSession();
    
    if (status === "loading") {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-black" />
            </div>
        );
    }
    return (
        <div>
            <EmbedClient ownerId={data?.user?.id!} />
        </div>
    )
}

export default Page