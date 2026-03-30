import { FaBarsStaggered } from "react-icons/fa6";

export default function Topbar({ toggleSidebar }) {

    return (
        <div className="bg-white shadow-md p-4 flex items-center gap-4">

            <button
                onClick={toggleSidebar}
                className="text-xl cursor-pointer"
            >
                <FaBarsStaggered />
            </button>

            <h1 className="text-lg font-semibold">
                Nway Technologies, (Indore)
            </h1>

        </div>
    );
}