import TableComponent from "@/components/table";
import FullWidthLayout from "@/layouts/fullWidthLayout";
import { createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute("/cars")({
    component: () => (
        <FullWidthLayout>
            <RouteComponent></RouteComponent>
        </FullWidthLayout>
    )
})

function RouteComponent() {
    return(
        <div className="w-full">
            <TableComponent></TableComponent>
        </div>
    )
}