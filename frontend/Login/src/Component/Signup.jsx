import React from 'react'
import { useState } from 'react'
import axios from 'axios';

const Signup = () => {
  const [value, setValue] = useState({
    name:'',
    email:'',
    password:''
  });

  
  const handleChange = (e)=>{
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit  = async(e)=>{
    e.preventDefault();
    const register = await axios.post("http://localhost:3000/register", value);
    console.log(register.data);
    setValue({
       name:'',
      email:'',
      password:''
    });
    alert("login done");
    
  }
  return (
   <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-500 via-purple-500 to-yellow-200">
  
  <div className="bg-white p-8 rounded-2xl shadow-2xl w-96">
    <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
      Login
    </h2>

    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Name"
        name='name'
        value={value.name}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <input
        type="email"
        placeholder="Email"
        name='email'
        value={value.email}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <input
        type="password"
        placeholder="Password"
        name='password'
        value={value.password}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        Submit
      </button>
    </form>
  </div>

</div>

  )
}

export default Signup
