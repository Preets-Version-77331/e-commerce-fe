'use client';

import { Category, Product } from '@/app/types';
import axios from 'axios';
import { useEffect, useState } from 'react';




export default function ProductsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [products, setProducts] = useState<Product[]>([]);

  const fetchCategories = async () => {
    const res = await axios.get('http://localhost:3001/category');
    setCategories(res.data);
  };

  const fetchProducts = async () => {
    const res = await axios.get('http://localhost:3001/products');
    setProducts(res.data);
  };

  const submitHandler = async (e : any) => {
    e.preventDefault();

    await axios.post('http://localhost:3001/products', {
      title,
      price,
      categoryId: category,
    });

    setTitle('');
    setPrice('');
    setCategory('');
    fetchProducts();
  };

  const deleteProduct = async (id: any) => {
    await axios.delete(`http://localhost:3001/products/${id}`);
    fetchProducts();
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Add Product</h2>

      <form onSubmit={submitHandler}>
        <input
          placeholder="Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <button type="submit">Add Product</button>
      </form>

      <hr />

      <h3>Products List</h3>

      {products.map((p) => (
        <div key={p._id}>
          {p.title} – ₹{p.price}
          <button onClick={() => deleteProduct(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
