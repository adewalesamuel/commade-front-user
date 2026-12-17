import { Outlet } from "react-router-dom"
import { type PropsWithChildren } from "react"
import { ToastContainer } from "react-toastify"

export function MainLayout({children}: PropsWithChildren) {
    return (
        <div className="d-flex flex-column min-vh-100">
            <div className="d-flex flex-grow-1">
                <main className="flex-grow-1 bg-light p-3 p-md-4" style={{ minWidth: 0 }}>
                    <Outlet />
                    {children}
                </main>
            </div>
            <ToastContainer />
        </div>
    )
} 
