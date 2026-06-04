import { Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";

const Header = () => {
    const navlink = <>
        <li><Link to="/home">Dashboard</Link></li>
        <li><Link to="/home/all-tasks">All Tasks</Link></li>
        <li><Link to="/home/completed-tasks">Completed Tasks</Link></li>
    </>

    return (
        <div className="">

            <div className="navbar px-1 md:px-24 bg-slate-900">
                <div className="navbar-start">
                    <div className="dropdown">
                        <label tabIndex={0} className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                        </label>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-slate-900 rounded-box w-52">
                            {navlink}
                        </ul>
                    </div>
                    <Link to="/home" className="btn btn-ghost normal-case text-xl">Spry Assignment</Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {navlink}
                    </ul>
                </div>
            </div>
            <ToastContainer />
        </div>
    );
}

export default Header;
