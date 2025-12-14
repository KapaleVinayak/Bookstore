import { Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
const BookCard = ({ book, onDelete }) => {
  return (
    <div className='bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden group'>
      <div className='h-32 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden'>
        <div className='absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity duration-300'></div>
        <div className='absolute bottom-3 left-4 text-white font-bold text-lg drop-shadow-md'>
          ${book.price}
        </div>
      </div>

      <div className='p-5'>
        <h3
          className='font-bold text-xl text-slate-800 mb-1 truncate'
          title={book.title}
        >
          {book.title}
        </h3>
        <p className='text-slate-500 text-sm font-medium mb-4 flex items-center gap-1'>
          by <span className='text-slate-700'>{book.author}</span>
        </p>

        <div className='flex gap-2 pt-2 border-t border-slate-100 mt-2'>
          <Link
            to={`/edit/${book.id}`}
            className='flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-200 text-sm font-medium'
          >
            <Edit className='w-4 h-4' />
            Edit
          </Link>
          <button
            onClick={() => onDelete(book.id)}
            className='flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors duration-200 text-sm font-medium'
          >
            <Trash2 className='w-4 h-4' />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
