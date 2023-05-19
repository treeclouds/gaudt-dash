import DataTable from "react-data-table-component";
import { useState, useEffect } from "react";
import { location } from "../../../../../../dummy/location";
export const TableA = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [perPage, setPerPage] = useState(5);

  const columns = [
    {
      name: "User ID",
      selector: (row) => row.id,
    },
    {
      name: "Title",
      selector: (row) => row.title,
    },
  ];

  useEffect(() => {
    setData(location());
  }, []);

  const paginationComponentOptions = {
    selectAllRowsItem: true,
    selectAllRowsItemText: "ALL",
  };

  return (
    <div className="datatable" style={{ margin: "20px" }}>
      <p>Top Congation</p>
      <DataTable
        columns={columns}
        data={data}
        // pagination
      />
      <a className="prevta border ">
        &#10094;
      </a>
      <a className="nextta border">
        &#10095;
      </a>
      <div className="pageex">
        5 Show 10
      </div>
    </div>
  );
};
