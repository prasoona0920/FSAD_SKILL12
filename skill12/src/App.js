import { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
  const [editData, setEditData] = useState(null);
  const [reload, setReload] = useState(false);

  const refresh = () => setReload(!reload);

  return (
    <div>
      <h1>Student Management System</h1>

      <AddStudent
        editData={editData}
        refresh={refresh}
        clearEdit={() => setEditData(null)}
      />

      <StudentList
        onEdit={(s) => setEditData(s)}
        reload={reload}
      />
    </div>
  );
}

export default App;