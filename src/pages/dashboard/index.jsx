import dynamic from "next/dynamic";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

function Dashboard() {
    return (
        <DashboardLayout>
            <h2 className="text-2xl font-semibold">
                Welcome to Dashboard
            </h2>

            <p className="mt-4">
                This is your main content area.
            </p>
        </DashboardLayout>
    );
}

export default dynamic(() => Promise.resolve(Dashboard), {
    ssr: false,
});