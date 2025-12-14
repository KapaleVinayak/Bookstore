import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";
import { Save, X } from "lucide-react";
import React from "react";
const BookForm = ({ initialData = {}, isEdit = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/${initialData.id}`, formData);
        toast.success("Book updated successfully!");
      } else {
        await api.post("", formData);
        toast.success("Book added successfully!");
      }
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Failed to save book. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-white rounded-2xl shadow-xl border border-slate-100 p-8 max-w-2xl mx-auto'
    >
      <div className='space-y-6'>
        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>
            Book Title
          </label>
          <input
            type='text'
            name='title'
            value={formData.title}
            onChange={handleChange}
            required
            className='w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 outline-none'
            placeholder='Enter book title'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>
            Author
          </label>
          <input
            type='text'
            name='author'
            value={formData.author}
            onChange={handleChange}
            required
            className='w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 outline-none'
            placeholder='Enter author name'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>
            Price ($)
          </label>
          <input
            type='number'
            name='price'
            value={formData.price}
            onChange={handleChange}
            required
            min='0.01'
            step='0.01'
            className='w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 outline-none'
            placeholder='0.00'
          />
        </div>

        <div className='flex gap-4 pt-4 border-t border-slate-50 mt-8'>
          <button
            type='button'
            onClick={() => navigate("/")}
            className='flex-1 px-6 py-3 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors duration-200 flex items-center justify-center gap-2'
          >
            <X className='w-5 h-5' />
            Cancel
          </button>
          <button
            type='submit'
            disabled={loading}
            className='flex-1 px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all duration-200 hover:shadow-indigo-200 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2'
          >
            {loading ? (
              "Saving..."
            ) : (
              <>
                <Save className='w-5 h-5' />
                {isEdit ? "Update Book" : "Save Book"}
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default BookForm;
