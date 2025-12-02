import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const App = () => {
  const [searchText, setSearchText] = React.useState("");

  const users = [
    { id: 1, firstName: "Aarav", lastName: "Sharma", email: "aarav.sharma@example.com", phone: "9876543201", role: "Admin" },
    { id: 2, firstName: "Riya", lastName: "Patel", email: "riya.patel@example.com", phone: "9876543202", role: "User" },
    { id: 3, firstName: "Imran", lastName: "Hussain", email: "imran.hussain@example.com", phone: "9876543203", role: "Manager" },
    { id: 4, firstName: "Ayesha", lastName: "Khan", email: "ayesha.khan@example.com", phone: "9876543204", role: "User" },
    { id: 5, firstName: "Rohan", lastName: "Singh", email: "rohan.singh@example.com", phone: "9876543205", role: "Admin" },
    { id: 6, firstName: "Zoya", lastName: "Ahmed", email: "zoya.ahmed@example.com", phone: "9876543206", role: "User" },
    { id: 7, firstName: "Kabir", lastName: "Mehta", email: "kabir.mehta@example.com", phone: "9876543207", role: "User" },
    { id: 8, firstName: "Sara", lastName: "Sheikh", email: "sara.sheikh@example.com", phone: "9876543208", role: "Manager" },
    { id: 9, firstName: "Aman", lastName: "Verma", email: "aman.verma@example.com", phone: "9876543209", role: "Admin" },
    { id: 10, firstName: "Neha", lastName: "Gupta", email: "neha.gupta@example.com", phone: "9876543210", role: "User" },
    { id: 11, firstName: "Aditya", lastName: "Jain", email: "aditya.jain@example.com", phone: "9876543211", role: "User" },
    { id: 12, firstName: "Priya", lastName: "Nair", email: "priya.nair@example.com", phone: "9876543212", role: "Admin" },
    { id: 13, firstName: "Farhan", lastName: "Ali", email: "farhan.ali@example.com", phone: "9876543213", role: "Manager" },
    { id: 14, firstName: "Kritika", lastName: "Das", email: "kritika.das@example.com", phone: "9876543214", role: "User" },
    { id: 15, firstName: "Ritik", lastName: "Sharma", email: "ritik.sharma@example.com", phone: "9876543215", role: "Admin" },
    { id: 16, firstName: "Sameer", lastName: "Khan", email: "sameer.khan@example.com", phone: "9876543216", role: "User" },
    { id: 17, firstName: "Nisha", lastName: "Mehra", email: "nisha.mehra@example.com", phone: "9876543217", role: "Manager" },
    { id: 18, firstName: "Yusuf", lastName: "Patel", email: "yusuf.patel@example.com", phone: "9876543218", role: "User" },
    { id: 19, firstName: "Tanya", lastName: "Kapoor", email: "tanya.kapoor@example.com", phone: "9876543219", role: "Admin" },
    { id: 20, firstName: "Arjun", lastName: "Sinha", email: "arjun.sinha@example.com", phone: "9876543220", role: "User" }
  ];


  const filteredUsers = users.filter((user) => {
    const values = `${user.firstName} ${user.lastName} ${user.email} ${user.phone} ${user.role}`.toLowerCase();
    return values.includes(searchText.toLowerCase());
  });


  const handleEdit = (row) => {
    console.log("Editing user:", row);
    alert(`Editing user: ${row.firstName} ${row.lastName}`);
  };


  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      console.log("Deleted user id:", id);
    }
  };

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5, sortable: false },
    {
      field: "fullName",
      headerName: "Full Name",
      flex: 1,
      sortable: false,
      renderCell: (params) => `${params.row.firstName} ${params.row.lastName}`,
    },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "phone", headerName: "Phone", flex: 1 },
    { field: "role", headerName: "Role", flex: 1 },


    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      sortable: false,
      renderCell: (params) => (
        <>
          <IconButton color="primary" onClick={() => handleEdit(params.row)}>
            <EditIcon />
          </IconButton>

          <IconButton color="error" onClick={() => handleDelete(params.row.id)}>
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <Box sx={{ height: 600, width: "100%" }}>


      <TextField
        label="Search Users..."
        fullWidth
        sx={{ mb: 2 }}
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />


      <DataGrid
        rows={filteredUsers}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
        }}
        pageSizeOptions={[5]}
      />
    </Box>
  );
};

export default App;
