import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import BookForm from "../components/BookForm";
import { ArrowLeft, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import React from "react";
const EditBook = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await api.get(`/${id}`);
        setBook(response.data.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load book details");
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-[50vh]'>
        <Loader2 className='w-10 h-10 text-indigo-500 animate-spin' />
      </div>
    );
  }

  if (!book) {
    return (
      <div className='text-center py-20'>
        <h2 className='text-2xl font-bold text-slate-800'>Book not found</h2>
        <Link
          to='/'
          className='text-indigo-600 hover:underline mt-4 inline-block'
        >
          Go back home
        </Link>
      </div>
    );
  }

  return (
    <div className='max-w-2xl mx-auto'>
      <div className='mb-8'>
        <Link
          to='/'
          className='inline-flex items-center text-slate-500 hover:text-indigo-600 transition-colors duration-200 mb-4 font-medium'
        >
          <ArrowLeft className='w-4 h-4 mr-1' />
          Back to Library
        </Link>
        <h1 className='text-3xl font-bold text-slate-900'>Edit Book</h1>
        <p className='text-slate-500 mt-2'>
          Update the details for "{book.title}"
        </p>
      </div>

      <BookForm initialData={book} isEdit={true} />
    </div>
  );
};

export default EditBook;
