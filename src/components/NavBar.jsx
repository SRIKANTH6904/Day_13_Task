const NavBar=()=>{

    return(
        <>
        <nav className="w-full bg-white shadow-md sticky p-4 z-50 flex justify-between items-center">
            <h2 className="text-3xl font-bold text-slate-700">TravelGo</h2>
    
    <ul className="hidden md:flex items-center gap-8 font-medium text-slate-600">
        <li className="hover:text-rose-500 cursor-pointer">Home</li>
        <li className="hover:text-rose-500 cursor-pointer">Destinations</li>
        <li className="hover:text-rose-500 cursor-pointer">Packages</li>
        <li className="hover:text-rose-500 cursor-pointer">Contact</li>
    </ul>
        
        </nav>
        </>
    )

}
export default NavBar;