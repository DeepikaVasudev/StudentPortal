import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/slice/authSlice";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const error = useSelector((state) => state.auth.error);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ username, password }));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-xl shadow-lg overflow-hidden w-3/4 max-w-4xl">
        
        
        <div className="hidden md:flex items-center justify-center bg-orange-300 text-white p-8">
          <h2 className="text-3xl font-bold">Student Records Portal</h2>
        </div>

       
        <div className="flex items-center justify-center p-8">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-800 text-center">
              Login
            </h3>

            {error && (
              <p className="text-red-500 text-center">{error}</p>
            )}

            <div>
              <label className="block text-gray-600 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Enter password"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
