'use client'
import EmbedClient from "@/components/EmbedClient";
import { useSession } from "next-auth/react"

const Page = () => {
    const { data, status } = useSession();

    if (status === "loading") {
        return <div>Loading...</div>;
    }
    return (
        <div>
            <EmbedClient ownerId={data?.user?.id!} />
        </div>
    )
}

export default Page