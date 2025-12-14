import { useState, useEffect } from "react";
import api from "../services/api";
import BookCard from "../components/BookCard";
import { Search, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import React from "react";
const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await api.get("");
      setBooks(response.data.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load books.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await api.delete(`/${id}`);
      setBooks(books.filter((book) => book.id !== id));
      toast.success("Book deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete book");
    }
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[50vh]'>
        <Loader2 className='w-10 h-10 text-indigo-500 animate-spin mb-4' />
        <p className='text-slate-500 font-medium'>Loading your library...</p>
      </div>
    );
  }

  return (
    <div className='space-y-8'>
      <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold text-slate-800'>Your Library</h1>
          <p className='text-slate-500 mt-1'>Manage your book collection</p>
        </div>

        <div className='relative group'>
          <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
            <Search className='h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors duration-200' />
          </div>
          <input
            type='text'
            placeholder='Search books...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='pl-10 pr-4 py-2.5 w-full md:w-80 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all duration-200 shadow-sm'
          />
        </div>
      </div>

      {filteredBooks.length === 0 ? (
        <div className='text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300'>
          <div className='mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4'>
            <Search className='w-8 h-8 text-slate-400' />
          </div>
          <h3 className='text-lg font-medium text-slate-900'>No books found</h3>
          <p className='text-slate-500 mt-1'>
            Try adjusting your search or add a new book.
          </p>
        </div>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
