// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import GlobalErrorAlert from "../../components/Layout/GlobalErrorAlert/GlobalErrorAlert";
// import GlobalSuccessAlert from "../../components/Layout/GlobalSuccessAlert/GlobalSuccessAlert";
// import "./Hotel.css";
// import HotelCreateModal from "./HotelCreateModal";
// import HotelDeleteConfirm from "./HotelDeleteConfirm";
// import HotelDetailModal from "./HotelDetailModal";
// import HotelEditModal from "./HotelEditModal";
// import HotelRow from "./HotelRow";
// import {
//   createHotel,
//   deleteHotel,
//   getAllHotels,
//   updateHotel,
// } from "./hotelSlice";

// const HotelList = () => {
//   const dispatch = useDispatch();
//   const { hotels, error } = useSelector((state) => state.hotel);
//   const [selected, setSelected] = useState([]);
//   const [showHotel, setShowHotel] = useState(null); // hotel được xem chi tiết
//   const [editHotel, setEditHotel] = useState(null);
//   const [hotelToDelete, setHotelToDelete] = useState(null);
//   const [isCreating, setIsCreating] = useState(false);
//   const [globalError, setGlobalError] = useState(null);
//   const [globalSuccess, setGlobalSuccess] = useState(null);

//   useEffect(() => {
//     dispatch(getAllHotels());
//   }, [dispatch]);

//   useEffect(() => {
//     if (globalSuccess) {
//       const timer = setTimeout(() => setGlobalSuccess(null), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [globalSuccess]);

//   useEffect(() => {
//     if (globalError) {
//       const timer = setTimeout(() => setGlobalError(null), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [globalError]);

//   const isAllSelected = selected.length === hotels.length;

//   const toggleSelectAll = () => {
//     if (isAllSelected) {
//       setSelected([]);
//     } else {
//       setSelected(hotels.map((h) => h.id));
//     }
//   };

//   const toggleSelect = (id) => {
//     if (selected.includes(id)) {
//       setSelected(selected.filter((x) => x !== id));
//     } else {
//       setSelected([...selected, id]);
//     }
//   };

//   const handleSaveEdit = (newData) => {
//     if (!editHotel?._id) return;

//     dispatch(updateHotel({ id: editHotel._id, data: newData }))
//       .unwrap()
//       .then(() => {
//         setGlobalSuccess("Hotel updated successfully.");
//       })
//       .catch((err) => {
//         const message =
//           err?.message?.includes("403") || err?.status === 403
//             ? err.message || "You are not authorized to update this hotel."
//             : err.message || "Failed to update hotel.";
//         setGlobalError(message);
//       });

//     setEditHotel(null); // đóng modal sau khi gọi xong
//   };

//   const handleDeleteHotel = (id) => {
//     dispatch(deleteHotel(id))
//       .unwrap()
//       .then(() => {
//         setGlobalSuccess("Hotel deleted successfully.");
//       })
//       .catch((err) => {
//         const message =
//           err?.message?.includes("403") || err?.status === 403
//             ? err.message || "You are not authorized to delete this hotel."
//             : err.message || "Failed to delete hotel.";
//         setGlobalError(message);
//       });

//     setHotelToDelete(null); // đóng modal
//   };

//   const handleCreateHotel = (data) => {
//     dispatch(createHotel(data))
//       .unwrap()
//       .then(() => {
//         setGlobalSuccess("Hotel created successfully.");
//         setIsCreating(false); // Đóng modal
//       })
//       .catch((err) => {
//         const message =
//           err?.message?.includes("403") || err?.status === 403
//             ? err.message || "You are not authorized to create this hotel."
//             : err.message || "Failed to create hotel.";
//         setGlobalError(message);
//       });
//   };

//   return (
//     <div className="hotel-page">
//       <div className="hotel-header">
//         <h2>Hotel Management</h2>
//         <button className="create-button" onClick={() => setIsCreating(true)}>
//           + Create Hotel
//         </button>
//       </div>

//       <div className="hotel-list">
//         <div className="hotel-list-header">
//           <input
//             type="checkbox"
//             checked={isAllSelected}
//             onChange={toggleSelectAll}
//           />
//           <span>ID</span>
//           <span>Name</span>
//           <span>Type</span>
//           <span>Room</span>
//           <span>City</span>
//           <span>Action</span>
//         </div>

//         {hotels.map((hotel) => (
//           <HotelRow
//             key={hotel._id}
//             hotel={hotel}
//             checked={selected.includes(hotel._id)}
//             toggleSelect={toggleSelect}
//             onDetail={() => setShowHotel(hotel)} // gửi dữ liệu để mở modal
//             onEdit={() => setEditHotel(hotel)}
//             onDelete={() => setHotelToDelete(hotel)}
//           />
//         ))}
//       </div>

//       <div className="pagination">
//         <button>{`<`}</button>
//         <span>1</span>
//         <span className="active">2</span>
//         <span>3</span>
//         <button>{`>`}</button>
//       </div>

//       <HotelDetailModal hotel={showHotel} onClose={() => setShowHotel(null)} />
//       <HotelEditModal
//         hotel={editHotel}
//         onClose={() => setEditHotel(null)}
//         onSave={handleSaveEdit}
//       />
//       <HotelDeleteConfirm
//         hotel={hotelToDelete}
//         onClose={() => setHotelToDelete(null)}
//         onConfirm={handleDeleteHotel}
//       />
//       {isCreating && (
//         <HotelCreateModal
//           onClose={() => setIsCreating(false)}
//           onCreate={handleCreateHotel}
//         />
//       )}
//       {globalError && (
//         <GlobalErrorAlert
//           message={globalError}
//           onClose={() => setGlobalError(null)}
//         />
//       )}
//       {globalSuccess && (
//         <GlobalSuccessAlert
//           message={globalSuccess}
//           onClose={() => setGlobalSuccess(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default HotelList;
import { Box, Button, Stack } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import GlobalErrorAlert from "../../components/Layout/GlobalErrorAlert/GlobalErrorAlert";
import GlobalSuccessAlert from "../../components/Layout/GlobalSuccessAlert/GlobalSuccessAlert";
import HotelCreateModal from "./HotelCreateModal";
import HotelDeleteConfirm from "./HotelDeleteConfirm";
import HotelDetailModal from "./HotelDetailModal";
import HotelEditModal from "./HotelEditModal";
import {
  createHotel,
  deleteHotel,
  getAllHotels,
  updateHotel,
} from "./hotelSlice";

const HotelList = () => {
  const dispatch = useDispatch();
  const { hotels = [], isLoading } = useSelector((state) => state.hotel);

  const [showHotel, setShowHotel] = useState(null);
  const [editHotel, setEditHotel] = useState(null);
  const [hotelToDelete, setHotelToDelete] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [globalError, setGlobalError] = useState(null);
  const [globalSuccess, setGlobalSuccess] = useState(null);

  useEffect(() => {
    dispatch(getAllHotels());
  }, [dispatch]);

  // ===== rows =====
  const rows = hotels.map((h) => ({
    id: h._id,
    name: h.name,
    type: h.type,
    rooms: h.rooms?.map((r) => r.title).join(", ") ?? "",
    city: h.city,
    raw: h, // giữ lại object gốc để dùng cho action
  }));

  // ===== columns =====
  const columns = [
    {
      field: "id",
      headerName: "ID",
      minWidth: 220,
      flex: 1.3,
      renderCell: (params) => (
        <span title={params.value} style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
          {params.value}
        </span>
      ),
    },
    { field: "name", headerName: "Name", flex: 1 },
    { field: "type", headerName: "Type", flex: 1 },
    { field: "rooms", headerName: "Rooms", flex: 1.5 },
    { field: "city", headerName: "City", flex: 1 },
    {
      field: "actions",
      headerName: "Action",
      sortable: false,
      flex: 1.5,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" onClick={() => setShowHotel(row.raw)}>
            Detail
          </Button>
          <Button size="small" color="warning" onClick={() => setEditHotel(row.raw)}>
            Edit
          </Button>
          <Button size="small" color="error" onClick={() => setHotelToDelete(row.raw)}>
            Delete
          </Button>
        </Stack>
      ),
    },
  ];

  // ===== handlers =====
  const handleSaveEdit = (data) => {
    dispatch(updateHotel({ id: editHotel._id, data }))
      .unwrap()
      .then(() => setGlobalSuccess("Hotel updated successfully"))
      .catch((err) => setGlobalError(err.message || "Update failed"));
    setEditHotel(null);
  };

  const handleDeleteHotel = (id) => {
    dispatch(deleteHotel(id))
      .unwrap()
      .then(() => setGlobalSuccess("Hotel deleted successfully"))
      .catch((err) => setGlobalError(err.message || "Delete failed"));
    setHotelToDelete(null);
  };

  const handleCreateHotel = (data) => {
    dispatch(createHotel(data))
      .unwrap()
      .then(() => {
        setGlobalSuccess("Hotel created successfully");
        setIsCreating(false);
      })
      .catch((err) => setGlobalError(err.message || "Create failed"));
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <h2>Hotel Management</h2>
        <Button variant="contained" onClick={() => setIsCreating(true)}>
          + Create Hotel
        </Button>
      </Box>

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
          sx={{ minWidth: 900 }}
        />
      </Box>

      {/* ===== Modals ===== */}
      <HotelDetailModal hotel={showHotel} onClose={() => setShowHotel(null)} />
      <HotelEditModal hotel={editHotel} onClose={() => setEditHotel(null)} onSave={handleSaveEdit} />
      <HotelDeleteConfirm hotel={hotelToDelete} onClose={() => setHotelToDelete(null)} onConfirm={handleDeleteHotel} />
      {isCreating && <HotelCreateModal onClose={() => setIsCreating(false)} onCreate={handleCreateHotel} />}

      {globalError && <GlobalErrorAlert message={globalError} onClose={() => setGlobalError(null)} />}
      {globalSuccess && <GlobalSuccessAlert message={globalSuccess} onClose={() => setGlobalSuccess(null)} />}
    </Box>
  );
};

export default HotelList;

