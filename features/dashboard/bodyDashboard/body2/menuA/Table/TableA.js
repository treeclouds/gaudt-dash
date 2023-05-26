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
        style={{borderRadius:"25px"}}
      />
      <div class="container">
  <div class="row">
    <div class="col-sm">
            <a className="prevta border  ">
        &#10094;
      </a>
    </div>
    <div class="col-sm">
    <div className="pageex mt-3">
        5 Show 10
      </div>
    </div>
    <div class="col-sm">
    <a className="nextta border">
        &#10095;
      </a>
    </div>
  </div>
</div>



    </div>
  );
};
