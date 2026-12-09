import { columns } from "../scan/columns";
import { DataTable } from "../scan/DataTable.tsx";
import useSWR from "swr";
import { useParams } from "react-router-dom";
import { ErrorMessage } from "../components/error-message.tsx";
import { Loading } from "../components/loading.tsx";
import { Scan } from "../types.ts";

// Flask API URL stored as an env variable
const apiUrl = import.meta.env.VITE_API_URL;
const fetcher = (url: RequestInfo | URL) =>
  fetch(url).then((res) => res.json());

export const ScanPage = () => {
  // Get the ID of the scan from the URL Parameters
  const { scan_id } = useParams();
  const { data, error, isLoading } = useSWR(
    `${apiUrl}/scans/${scan_id}`,
    fetcher,
  );

  // Set error and loading components based on what SWR returns
  if (error) return <ErrorMessage message={error.message} />;
  if (isLoading) return <Loading />;

  if (data) {
    // Set the data received
    const theData: Scan[][] = Object.values(data);

    return (
      <div className="container my-12">
        <h1 className="font-bold text-2xl mb-4">Scan #{scan_id}</h1>
        <ul className="mb-8">
          <li>Scan date: {data.timestamp}</li>
          <li>
            User: <a href={`/users/${data.user_id}`}>{data.user_id}</a>
          </li>
        </ul>
        <DataTable columns={columns} data={theData[0]} />
      </div>
    );
  }
};
