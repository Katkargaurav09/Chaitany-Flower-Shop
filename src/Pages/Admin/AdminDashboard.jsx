import { useState } from "react";
import AdminLayout from "../../Components/Layout/AdminLayout";
import { Outlet } from "react-router-dom";
import { products as initialProducts } from "../../data/products";

export default function AdminDashboard() {
  const [productList, setProductList] = useState(initialProducts);
  return (
    <>
      <AdminLayout />
      <Outlet />
    </>
  );
}
