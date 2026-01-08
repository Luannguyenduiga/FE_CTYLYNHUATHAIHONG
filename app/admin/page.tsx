"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // State cho việc đăng sản phẩm
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:3000/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      setIsLoggedIn(true);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Đăng nhập thất bại');
    }
  };

  const handlePostProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Giả sử bạn có route BE: /products
      // await axios.post('http://localhost:3000/products', { productName, price, description });
      setMsg("Đăng sản phẩm thành công! (Dữ liệu đã sẵn sàng gửi đi)");
      setProductName(''); setPrice(''); setDescription('');
    } catch (err) {
      setMsg("Lỗi khi đăng bài.");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
  };

  // GIAO DIỆN FORM ĐĂNG NHẬP
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
          <h2 className="text-3xl font-extrabold text-blue-600 text-center mb-8 uppercase tracking-wider">Ly Thải Hồng Admin</h2>
          {error && <p className="bg-red-50 text-red-500 p-3 rounded-lg text-sm mb-4 border border-red-100">{error}</p>}
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="text" placeholder="Tên đăng nhập" 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-black"
              value={username} onChange={(e) => setUsername(e.target.value)}
            />
            <input 
              type="password" placeholder="Mật khẩu" 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-black"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg">ĐĂNG NHẬP HỆ THỐNG</button>
          </form>
        </div>
      </div>
    );
  }

  // GIAO DIỆN DASHBOARD SAU KHI ĐĂNG NHẬP
  return (
    <div className="min-h-screen bg-gray-100 text-slate-800">
      {/* Sidebar & Header giả lập */}
      <nav className="bg-white p-4 shadow-md flex justify-between items-center px-8 border-b-2 border-blue-500">
        <span className="font-black text-xl text-blue-700 tracking-tighter">LY THẢI HỒNG <span className="text-gray-400 font-light">| DASHBOARD</span></span>
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium bg-blue-50 px-3 py-1 rounded-full text-blue-600">Admin: {user?.username}</span>
          <button onClick={handleLogout} className="text-red-500 text-sm font-bold hover:text-red-700 underline decoration-2">ĐĂNG XUẤT</button>
        </div>
      </nav>

      <div className="p-8 max-w-7xl mx-auto">
        {/* Phần Thống kê */}
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">📊 Thống kê hệ thống</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard title="Tổng sản phẩm" count="156" color="border-blue-500" />
          <StatCard title="Lượt xem bài viết" count="12,400" color="border-purple-500" />
          <StatCard title="Yêu cầu báo giá" count="42" color="border-yellow-500" />
          <StatCard title="Khách hàng mới" count="+12" color="border-green-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Phần Đăng bài */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold mb-6 text-gray-700 border-b pb-2">📦 Đăng sản phẩm mới</h3>
            {msg && <p className="mb-4 text-green-600 font-bold bg-green-50 p-2 rounded text-center">{msg}</p>}
            <form onSubmit={handlePostProduct} className="space-y-4">
              <input 
                type="text" placeholder="Tên sản phẩm (VD: Ly nhựa PP 500ml)" 
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                value={productName} onChange={(e) => setProductName(e.target.value)} required
              />
              <input 
                type="number" placeholder="Giá dự kiến (VNĐ)" 
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                value={price} onChange={(e) => setPrice(e.target.value)} required
              />
              <textarea 
                placeholder="Mô tả chi tiết sản phẩm..." 
                rows={4}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                value={description} onChange={(e) => setDescription(e.target.value)} required
              ></textarea>
              <button className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-md">XÁC NHẬN ĐĂNG BÀI</button>
            </form>
          </div>

          {/* Danh sách bài đăng gần đây (Giả lập) */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold mb-6 text-gray-700 border-b pb-2">📝 Bài đăng gần nhất</h3>
            <div className="space-y-4">
              <RecentPostItem name="Ly PET 360ml nắp cầu" date="10 phút trước" status="Đang hiển thị" />
              <RecentPostItem name="Ly nhựa đáy bầu 700ml" date="2 giờ trước" status="Đang hiển thị" />
              <RecentPostItem name="Ống hút phi 12 trân châu" date="Hôm qua" status="Ẩn" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Các Component phụ để code sạch hơn
function StatCard({ title, count, color }: any) {
  return (
    <div className={`bg-white p-6 rounded-xl shadow-sm border-l-8 ${color}`}>
      <p className="text-gray-500 text-sm font-semibold uppercase">{title}</p>
      <p className="text-3xl font-black text-gray-800 mt-1">{count}</p>
    </div>
  );
}

function RecentPostItem({ name, date, status }: any) {
  return (
    <div className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors border-b last:border-0">
      <div>
        <p className="font-bold text-gray-800">{name}</p>
        <p className="text-xs text-gray-400">{date}</p>
      </div>
      <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${status === 'Ẩn' ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-700'}`}>
        {status}
      </span>
    </div>
  );
}