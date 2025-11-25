'use client'

import react, { FC } from "react"
import { useEffect, useContext} from "react";
import { UserContext } from "@/context/userContext";
import { useRouter } from "next/navigation";
import Dashboard from "@/view/Dashboard";
import Loading from "@/view/Loading";

const DashboardPage: react.FC = () => {
    const { user, isLoading } = useContext(UserContext);
    const router = useRouter()
    
    useEffect(() => {
        if(isLoading) return

        if(!user){
            router.replace('/login')
        }
    }, [user, isLoading, router])

    if (isLoading) return <Loading/>

    return(
            <Dashboard />
    )
}

export default DashboardPage;