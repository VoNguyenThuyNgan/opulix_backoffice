import { Box, Button, Stack } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import GlobalErrorAlert from "../../components/Layout/GlobalErrorAlert/GlobalErrorAlert";
import GlobalSuccessAlert from "../../components/Layout/GlobalSuccessAlert/GlobalSuccessAlert";
import RoomCreateModal from "./RoomCreateModal";
import RoomDeleteConfirm from "./RoomDeleteConfirm";
import RoomDetailModal from "./RoomDetailModal";
import RoomEditModal from "./RoomEditModal";
import { createRoom, deleteRoom, getAllRooms, updateRoom } from "./roomSlice";

const RoomList = () => {
  const dispatch = useDispatch();
  const { rooms = [], isLoading } = useSelector((state) => state.room);

  const [showRoom, setShowRoom] = useState(null);
  const [editRoom, setEditRoom] = useState(null);
  const [roomToDelete, setRoomToDelete] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [globalError, setGlobalError] = useState(null);
  const [globalSuccess, setGlobalSuccess] = useState(null);

  useEffect(() => {
    dispatch(getAllRooms());
  }, [dispatch]);

  useEffect(() => {
    console.log("Rooms", rooms);
  }, [rooms]);

  // ===== rows =====
  const rows = rooms.map((r) => ({
    id: r._id,
    title: r.title,
    price: r.price,
    maxPeople: r.maxPeople ?? 0,
    roomNumbers: r.roomNumbers?.join(", ") ?? "",
    raw: r,
  }));

  // ===== columns =====
  const columns = [
    {
      field: "id",
      headerName: "ID",
      minWidth: 220,
      flex: 1.4,
      renderCell: (params) => (
        <span
          title={params.value}
          style={{ overflow: "hidden", textOverflow: "ellipsis" }}
        >
          {params.value}
        </span>
      ),
    },
    { field: "title", headerName: "Title", flex: 1 },
    {
      field: "price",
      headerName: "Price ($)",
      type: "number",
      flex: 1,
    },
    {
      field: "maxPeople",
      headerName: "Max People",
      flex: 1,
      renderCell: ({ value }) => `${value} people`,
    },
    {
      field: "roomNumbers",
      headerName: "Room Numbers",
      flex: 1.5,
    },
    {
      field: "actions",
      headerName: "Action",
      sortable: false,
      flex: 1.6,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" onClick={() => setShowRoom(row.raw)}>
            Detail
          </Button>
          <Button
            size="small"
            color="warning"
            onClick={() => setEditRoom(row.raw)}
          >
            Edit
          </Button>
          <Button
            size="small"
            color="error"
            onClick={() => setRoomToDelete(row.raw)}
          >
            Delete
          </Button>
        </Stack>
      ),
    },
  ];

  // ===== handlers =====
  const handleSaveEdit = (data) => {
    dispatch(updateRoom({ id: editRoom._id, updateData: data }))
      .unwrap()
      .then(() => setGlobalSuccess("Room updated successfully."))
      .catch((err) => setGlobalError(err.message || "Update failed"));
    setEditRoom(null);
  };

  const handleDeleteRoom = (id) => {
    dispatch(deleteRoom(id))
      .unwrap()
      .then(() => setGlobalSuccess("Room deleted successfully."))
      .catch((err) => setGlobalError(err.message || "Delete failed"));
    setRoomToDelete(null);
  };

  const handleCreateRoom = (data) => {
    dispatch(createRoom(data))
      .unwrap()
      .then(() => {
        setGlobalSuccess("Room created successfully.");
        setIsCreating(false);
      })
      .catch((err) => setGlobalError(err.message || "Create failed"));
  };

  return (
    <Box sx={{ width: "100%" }}>
      {/* ===== Header ===== */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <h2>Room Management</h2>
        <Button variant="contained" onClick={() => setIsCreating(true)}>
          + Create Room
        </Button>
      </Box>

      {/* ===== DataGrid ===== */}
      <Box sx={{ height: 600, overflowX: "auto" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          loading={isLoading}
          checkboxSelection
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 15]}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 5 },
            },
          }}
          sx={{
            minWidth: 900,
            "& .MuiDataGrid-footerContainer": {
              minHeight: 40,
            },
          }}
        />
      </Box>

      {/* ===== Modals ===== */}
      <RoomDetailModal room={showRoom} onClose={() => setShowRoom(null)} />
      <RoomEditModal
        room={editRoom}
        onClose={() => setEditRoom(null)}
        onSave={handleSaveEdit}
      />
      <RoomDeleteConfirm
        room={roomToDelete}
        onClose={() => setRoomToDelete(null)}
        onConfirm={handleDeleteRoom}
      />
      {isCreating && (
        <RoomCreateModal
          onClose={() => setIsCreating(false)}
          onCreate={handleCreateRoom}
        />
      )}

      {globalError && (
        <GlobalErrorAlert
          message={globalError}
          onClose={() => setGlobalError(null)}
        />
      )}
      {globalSuccess && (
        <GlobalSuccessAlert
          message={globalSuccess}
          onClose={() => setGlobalSuccess(null)}
        />
      )}
    </Box>
  );
};

export default RoomList;
