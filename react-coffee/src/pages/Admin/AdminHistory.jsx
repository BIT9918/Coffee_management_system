import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminHistory() {
  const [rows, setRows] = useState([]);
  const [openRow, setOpenRow] = useState(null);

  useEffect(() => {
    api.get("/product-history")
      .then(res => {
        if (res.data.success) {
          setRows(res.data.data);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const toggleRow = (id) => {
    setOpenRow(openRow === id ? null : id);
  };

  const getSummary = (row) => {
    if (row.action === "create") {
      return `Created product: ${row.new_data?.name || "N/A"}`;
    }
    if (row.action === "update") {
      return `Updated product: ${row.new_data?.name || "N/A"}`;
    }
    if (row.action === "delete") {
      return `Deleted product: ${row.old_data?.name || "N/A"}`;
    }
  };

  return (
    <div className="w-screen flex justify-center bg-gray-50 min-h-screen">
      <div className="w-full max-w-5xl bg-white shadow-xl border-2 border-gray-100 rounded-xl p-8">
        <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Product History
        </h1>
        <a className="py-2 px-4 bg-blue-500 text-white rounded-lg" href="/admin">Back</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border">Action</th>
                <th className="p-3 border">Summary</th>
                <th className="p-3 border">Admin</th>
                <th className="p-3 border">Date</th>
              </tr>
            </thead>

            <tbody>
              {rows.length > 0 ? (
                rows.map((r) => (
                  <>
                    {/* MAIN ROW */}
                    <tr
                      key={r.id}
                      onClick={() => toggleRow(r.id)}
                      className="cursor-pointer hover:bg-gray-50 transition"
                    >
                      <td className="p-3 border font-medium capitalize">
                        {r.action}
                      </td>

                      <td className="p-3 border">
                        {getSummary(r)}
                      </td>

                      <td className="p-3 border">
                        {r.user_id}
                      </td>

                      <td className="p-3 border">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                    </tr>

                    {/* EXPANDED ROW */}
                    {openRow === r.id && (
                      <tr>
                        <td colSpan="4" className="p-4 border bg-gray-50">
                          {r.action === "create" && (
                            <pre className="text-xs bg-green-50 p-3 rounded overflow-x-auto">
                              {JSON.stringify(r.new_data, null, 2)}
                            </pre>
                          )}

                          {r.action === "update" && (
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <p className="font-semibold mb-2 text-gray-600">
                                  Before
                                </p>
                                <pre className="text-xs bg-gray-100 p-3 rounded overflow-x-auto">
                                  {JSON.stringify(r.old_data, null, 2)}
                                </pre>
                              </div>

                              <div>
                                <p className="font-semibold mb-2 text-blue-600">
                                  After
                                </p>
                                <pre className="text-xs bg-blue-50 p-3 rounded overflow-x-auto">
                                  {JSON.stringify(r.new_data, null, 2)}
                                </pre>
                              </div>
                            </div>
                          )}

                          {r.action === "delete" && (
                            <pre className="text-xs bg-red-50 p-3 rounded overflow-x-auto">
                              {JSON.stringify(r.old_data, null, 2)}
                            </pre>
                          )}
                        </td>
                      </tr>
                    )}
                  </>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center p-6 text-gray-500">
                    No history records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminHistory;