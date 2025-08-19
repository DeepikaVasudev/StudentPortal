
import { useDispatch } from "react-redux";
import { addStudent, updateStudent } from "../redux/slice/studentSlice";
import { useState, useEffect } from "react";

export default function StudentModal({ closeModal, student }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ name: "", age: "", course: "" });

  useEffect(() => {
    if (student) setFormData(student);
  }, [student]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (student) {
      dispatch(updateStudent({ ...formData, id: student.id }));
    } else {
      dispatch(addStudent({ ...formData }));
    }
    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">{student ? "Edit Student" : "Add Student"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="number"
            placeholder="Age"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Course"
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            className="w-full border p-2 rounded"
            required
          />
          <div className="flex justify-end gap-2">
            <button type="button" className="px-3 py-2 bg-gray-400 text-white rounded" onClick={closeModal}>
              Cancel
            </button>
            <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded">
              {student ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
