import { Home } from "./my pages/Home"
import { Profile } from "./my pages/Profile"
import { Pricing } from "./my pages/Pricing"
import Form from "./my pages/form"
import List from "./my pages/list"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import { TodoProvider } from "./context/TodoContext"

export const AppRouter = () => {
    return (
        <BrowserRouter>
            <TodoProvider>

                {/* Navbar */}
                <nav className="bg-gray-900 text-white px-6 py-4 shadow-md flex justify-between items-center">
                    
                    <h1 className="text-xl font-bold tracking-wide">
                        MyApp
                    </h1>

                    <div className="flex gap-6">
                        <Link 
                            to="/pricing" 
                            className="hover:text-yellow-400 transition duration-300"
                        >
                            Pricing
                        </Link>

                        <Link 
                            to="/profile" 
                            className="hover:text-yellow-400 transition duration-300"
                        >
                            Profile
                        </Link>

                        <Link 
                            to="/form" 
                            className="hover:text-yellow-400 transition duration-300"
                        >
                            Form
                        </Link>

                        <Link 
                            to="/list" 
                            className="hover:text-yellow-400 transition duration-300"
                        >
                            List
                        </Link>
                    </div>
                </nav>

                {/* Page Content */}
                <div className="p-6 min-h-screen bg-gray-100">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/pricing" element={<Pricing />} />
                        <Route path="/form" element={<Form />} />
                        <Route path="/list" element={<List />} />
                    </Routes>
                </div>

            </TodoProvider>
        </BrowserRouter>
    )
}