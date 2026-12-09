import { columns } from "../user/columns";
import { DataTable } from "../user/DataTable.tsx";
import useSWR from "swr";
import { useParams } from "react-router-dom";
import { ErrorMessage } from "../components/error-message.tsx";
import { Loading } from "../components/loading.tsx";
import { UserData } from "../types.ts";

// Flask API URL stored as an env variable
const apiUrl = import.meta.env.VITE_API_URL;
const fetcher = (url: RequestInfo | URL) =>
  fetch(url).then((res) => res.json());

export const UserPage = () => {
  // Get the ID of the user from the URL Parameters
  const { user_id } = useParams();
  const { data, error, isLoading } = useSWR(
    `${apiUrl}/users/${user_id}`,
    fetcher,
  );

  // Set error and loading components based on what SWR returns
  if (error) return <ErrorMessage message={error.message} />;
  if (isLoading) return <Loading />;

  if (data) {
    // Set the data received
    const theData: UserData[][] = Object.values(data);

    return (
      <div className="container py-12">
        <h1 className="font-bold text-2xl mb-4">{user_id}</h1>
        <DataTable columns={columns} data={theData[0]} />
      </div>
    );
  }
};
