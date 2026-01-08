import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllTransactions } from "./transactionSlice";

const TransactionList = () => {
  const dispatch = useDispatch();
  const { transactions = [], isLoading } = useSelector(
    (state) => state.transaction
  );

  useEffect(() => {
    dispatch(getAllTransactions());
  }, [dispatch]);

  const rows = transactions.map((tx) => ({
    id: tx._id,
    userName: tx.user?.username ?? "",
    hotelName: tx.hotel?.name ?? "",
    roomNumbers: Array.isArray(tx.room)
      ? tx.room.map((r) => r.number).join(", ")
      : "",
    date: tx.dateStart
      ? new Date(tx.dateStart).toLocaleDateString()
      : "",
    price: tx.price,
    payment: tx.payment,
    status: tx.status,
  }));

  const columns = [
    {
      field: "id",
      headerName: "ID",
      minWidth: 220, // chỉ minWidth, không width
      flex: 1.2,
      renderCell: (params) => (
        <span
          style={{
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "block",
            width: "100%",
          }}
          title={params.value}
        >
          {params.value}
        </span>
      ),
    },
    { field: "userName", headerName: "User", flex: 1 },
    { field: "hotelName", headerName: "Hotel", flex: 1.5 },
    { field: "roomNumbers", headerName: "Room", flex: 1 },
    { field: "date", headerName: "Date", flex: 1 },
    { field: "price", headerName: "Price ($)", type: "number", flex: 1 },
    { field: "payment", headerName: "Payment", flex: 1 },
    { field: "status", headerName: "Status", flex: 1 },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        height: 600,
        overflowX: "auto", // ⭐ quan trọng
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        loading={isLoading}
        disableRowSelectionOnClick
        pageSizeOptions={[5, 10, 15]}
        initialState={{
          pagination: {
            paginationModel: {
              page: 0,
              pageSize: 5,
            },
          },
        }}
        sx={{
          minWidth: 900, // ⭐ đảm bảo bảng không bị co quá
          "& .MuiDataGrid-footerContainer": {
            minHeight: 40,
          },
          "& .MuiDataGrid-columnHeaders": {
            minHeight: 44,
          },
        }}
      />
    </Box>
  );
};

export default TransactionList;
