import { columns } from "../users/columns";
import { DataTable } from "../users/DataTable.tsx";
import useSWR from "swr";
import { ErrorMessage } from "../components/error-message.tsx";
import { Loading } from "../components/loading.tsx";
import { UserData } from "../types.ts";

// Flask API URL stored as an env variable
const apiUrl = import.meta.env.VITE_API_URL;
const fetcher = (url: RequestInfo | URL) =>
  fetch(url).then((res) => res.json());

export const UsersPage = ({ card }: { card?: boolean }) => {
  const { data, error, isLoading } = useSWR(`${apiUrl}/users`, fetcher);

  // Set error and loading components based on what SWR returns
  if (error) return <ErrorMessage message={error.message} />;
  if (isLoading) return <Loading />;

  if (data) {
    // Set the data received
    const theData: UserData[][] = Object.values(data);


    return (
      <div className={!card ? "container my-12" : ""}>
        {!card && <h1 className="font-bold text-2xl mb-4">Users</h1>}
        <DataTable columns={columns} data={theData[0]} />
      </div>
    );
  }
};
