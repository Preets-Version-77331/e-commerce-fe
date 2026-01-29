'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';
import { Category } from '@/app/types';



export default function CategoriesPage() {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);

  const fetchCategories = async () => {
    const res = await axios.get('http://localhost:3001/category');
    setCategories(res.data);
  };

  const submitHandler = async (e: any) => {
    e.preventDefault();

    await axios.post('http://localhost:3001/category', {
      name,
      slug,
    });

    setName('');
    setSlug('');
    fetchCategories();
  };

  const deleteCategory = async (id :any) => {
    await axios.delete(`http://localhost:3001/category/${id}`);
    fetchCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div>
      <h2>Add Main Category</h2>

      <form onSubmit={submitHandler}>
        <input
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />

        <button type="submit">Add Category</button>
      </form>

      <hr />

      <h3>Category List</h3>

      {categories.map((cat) => (
        <div key={cat._id}>
          {cat.name}
          <button onClick={() => deleteCategory(cat._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
