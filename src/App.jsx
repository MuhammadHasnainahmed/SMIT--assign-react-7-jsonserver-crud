import React, { useState, useEffect } from "react";

function App() {
  const [show, setShow] = useState([]);
  const [formdata, setFormdata] = useState({
    name: "",
    age: "",
  });

  useEffect(() => {
    getdata();
  }, []);

  // Handle input change
  function handlechange(e) {
    const { name, value } = e.target;
    setFormdata({
      ...formdata,
      [name]: value,
    });
  }

  // Fetch all data
  async function getdata() {
    let res = await fetch("http://localhost:3000/posts");
    let data = await res.json();
    setShow(data);
  }

  // POST - Add data
  async function handlesubmit() {
    if (!formdata.name || !formdata.age) {
      alert("Please fill all fields");
      return;
    }
    let res = await fetch("http://localhost:3000/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formdata),
    });
    await res.json();
    getdata();
    setFormdata({ name: "", age: "" });
  }

  // DELETE - Remove data
  async function handleDelete(id) {
    await fetch(`http://localhost:3000/posts/${id}`, {
      method: "DELETE",
    });
    getdata();
  }

  // EDIT - Fill data in form
  function handleedit(item) {
    setFormdata(item);
  }

  // PUT - Update data
  async function handleupdate() {
    await fetch(`http://localhost:3000/posts/${formdata.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formdata),
    });
    getdata();
    setFormdata({ name: "", age: "" });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center p-6">
      <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-lg mt-10">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          🧾 API CRUD Operations
        </h1>

        {/* Form Section */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <input
            type="text"
            placeholder="Enter Name"
            onChange={handlechange}
            name="name"
            value={formdata.name}
            className="border border-gray-300 p-2 rounded-md flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="number"
            placeholder="Enter Age"
            onChange={handlechange}
            name="age"
            value={formdata.age}
            className="border border-gray-300 p-2 rounded-md flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {formdata.id ? (
            <button
              onClick={handleupdate}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md transition"
            >
              Update
            </button>
          ) : (
            <button
              onClick={handlesubmit}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition"
            >
              Submit
            </button>
          )}
        </div>

        <hr className="my-4" />

        {/* Display Section */}
        <div className="space-y-4">
          {show.length === 0 ? (
            <p className="text-center text-gray-500">No data found 😢</p>
          ) : (
            show.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 border border-gray-200 rounded-md p-4 shadow-sm hover:shadow-md transition"
              >
                <h1 className="text-xl font-semibold text-gray-800">
                  Name: <span className="text-indigo-700">{item.name}</span>
                </h1>
                <h2 className="text-lg text-gray-700">
                  Age: <span className="text-indigo-600">{item.age}</span>
                </h2>

                <div className="mt-3">
                  <button
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md mr-2 transition"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md transition"
                    onClick={() => handleedit(item)}
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
