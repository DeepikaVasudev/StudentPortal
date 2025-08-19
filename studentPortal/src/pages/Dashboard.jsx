
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents, deleteStudent } from "../redux/slice/studentSlice";
import StudentModal from "../components/StudentModal";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.students);
  const [showModal, setShowModal] = useState(false);
  const [editStudent, setEditStudent] = useState(null);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Student Records</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => { setEditStudent(null); setShowModal(true); }}
        >
          + Add Student
        </button>
      </div>

      {loading && <p>Loading...</p>}

      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Age</th>
            <th className="border px-4 py-2">Course</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map((student) => (
            <tr key={student.id} className="hover:bg-gray-50">
              
              <td className="border px-4 py-2">{student.name}</td>
              <td className="border px-4 py-2">{student.age}</td>
              <td className="border px-4 py-2">{student.course}</td>
              <td className="border px-4 py-2 space-x-2">
                <button
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                  onClick={() => { setEditStudent(student); setShowModal(true); }}
                >
                  Edit
                </button>
                <button
                  className="bg-red-600 text-white px-2 py-1 rounded"
                  onClick={() => dispatch(deleteStudent(student.id))}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <StudentModal closeModal={() => setShowModal(false)} student={editStudent} />
      )}
    </div>
  );
}
