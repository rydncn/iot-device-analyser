import { columns } from "../vulnerabilities/columns";
import { DataTable } from "../vulnerabilities/DataTable.tsx";
import useSWR from "swr";
import { ErrorMessage } from "../components/error-message.tsx";
import { Loading } from "../components/loading.tsx";
import { Vulnerability } from "../types.ts";

// Flask API URL stored as an env variable
const apiUrl = import.meta.env.VITE_API_URL;
const fetcher = (url: RequestInfo | URL) =>
  fetch(url).then((res) => res.json());

export const VulnerabilitiesPage = ({ card }: { card?: boolean }) => {
  const { data, error, isLoading } = useSWR(
    `${apiUrl}/vulnerabilities`,
    fetcher,
  );

  // Set error and loading components based on what SWR returns
  if (error) return <ErrorMessage message={error.message} />;
  if (isLoading) return <Loading />;

  if (data) {
    // Set the data received
    const theData: Vulnerability[] = Object.values(data);

    return (
      <div className={!card ? "container my-12" : ""}>
        {!card && (
          <h1
            className="font-bold text-2xl mb-4"
            data-testid="vulnerabilities-title"
          >
            Vulnerabilities
          </h1>
        )}
        <DataTable columns={columns} data={theData} />
      </div>
    );
  }
};
