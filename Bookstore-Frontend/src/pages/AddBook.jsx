import BookForm from "../components/BookForm";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
const AddBook = () => {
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
        <h1 className='text-3xl font-bold text-slate-900'>Add New Book</h1>
        <p className='text-slate-500 mt-2'>
          Enter the details of the new book below.
        </p>
      </div>

      <BookForm />
    </div>
  );
};

export default AddBook;
