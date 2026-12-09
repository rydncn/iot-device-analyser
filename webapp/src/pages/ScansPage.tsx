import { columns } from "../scans/columns";
import { DataTable } from "../scans/DataTable.tsx";
import useSWR from "swr";
import { ErrorMessage } from "../components/error-message.tsx";
import { Loading } from "../components/loading.tsx";
import { Scans } from "../types.ts";

// Flask API URL stored as an env variable
const apiUrl = import.meta.env.VITE_API_URL;
const fetcher = (url: RequestInfo | URL) =>
  fetch(url).then((res) => res.json());

export const ScansPage = ({ card }: { card?: boolean }) => {
  const { data, error, isLoading } = useSWR(`${apiUrl}/scans`, fetcher);

  // Set error and loading components based on what SWR returns
  if (error) return <ErrorMessage message={error.message} />;
  if (isLoading) return <Loading />;

  if (data) {
    // Set the data received
    const theData: Scans[][] = Object.values(data);

    return (
      <div className={!card ? "container my-12" : ""}>
        {!card && <h1 className="font-bold text-2xl mb-4">Scans</h1>}
        <DataTable columns={columns} data={theData[0]} />
      </div>
    );
  }
};
