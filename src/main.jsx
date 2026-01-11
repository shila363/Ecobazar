import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home.jsx'
import Layout from './pages/home/Layout.jsx'
import Search from './components/navigation/search/Search.jsx'
import Card from './components/card/Card.jsx'
import Product from './components/product/Product.jsx'
import Category from './components/category/Category.jsx'
import Count from './components/count/Count.jsx'
import Blog from './components/blog/Blog.jsx'
import Pages from './components/pages/Pages.jsx'
import Error from './components/error/Error.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />          
          <Route path="/search" element={<Search />} />
          <Route path="/card" element={<Card />} />
          <Route path="/product" element={<Product />} />
          <Route path="/category" element={<Category />} />
          <Route path="/count" element={<Count />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/pages" element={<Pages />} />     
        <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);




