// import { Product, Order } from "../types";

import { Product, Order } from "../types";

const API_BASE = "http://127.0.0.1:8000/api";
// example absolute: ""

class ApiService {

  // ---------- NORMALIZERS ----------

  private fromBackendProduct = (p: any): Product => ({
    id: String(p.id),
    name: p.name,
    description: p.description,
    price: Number(p.price),
    oldPrice: p.old_price ? Number(p.old_price) : undefined,
    category: p.category,
    skillLevel: p.skill_level,
    brand: p.brand,
    stock: p.stock,
    rating: Number(p.rating ?? 0),
    reviewsCount: p.reviews_count ?? 0,
    images: Array.isArray(p.images) ? p.images : [],
    specifications: p.specifications || {},
    isBestSeller: p.is_best_seller ?? false,
    isFeatured: p.is_featured ?? false
  });

  private toBackendProduct = (p: Partial<Product>) => ({
    name: p.name,
    description: p.description,
    price: p.price,
    old_price: p.oldPrice ?? null,
    category: p.category,
    skill_level: p.skillLevel,
    brand: p.brand,
    stock: p.stock,
    rating: p.rating ?? 0,
    reviews_count: p.reviewsCount ?? 0,
    images: p.images ?? [],
    specifications: p.specifications ?? {},
    is_best_seller: p.isBestSeller ?? false,
    is_featured: p.isFeatured ?? false
  });

  private fromBackendOrder = (o: any): Order => ({
    id: String(o.id ?? o.order_id),
    order_id: o.order_id,
    fullName: o.full_name,
    email: o.email,
    address: o.address,
    city: o.city,
    phone: o.phone,
    totalPrice: Number(o.total_price),
    items: Array.isArray(o.items_json) ? o.items_json : [],
    createdAt: o.created_at
  });

  // ---------- PRODUCTS ----------

  async getProducts(): Promise<Product[]> {
    const res = await fetch(`${API_BASE}/products/`);
    if (!res.ok) throw new Error("Failed to fetch products");

    const data = await res.json();
    return Array.isArray(data)
      ? data.map(this.fromBackendProduct)
      : [];
  }

  async addProduct(product: Partial<Product>): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(this.toBackendProduct(product))
    });

    if (!res.ok) {
      const err = await res.json();
      console.error("Add product error:", err);
      throw new Error("Add product failed");
    }

    return this.fromBackendProduct(await res.json());
  }

  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(this.toBackendProduct(product))
    });

    if (!res.ok) {
      const err = await res.json();
      console.error("Update product error:", err);
      throw new Error("Update product failed");
    }

    return this.fromBackendProduct(await res.json());
  }

  async deleteProduct(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/products/${id}/`, {
      method: "DELETE"
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Delete product error:", err);
      throw new Error("Delete product failed");
    }
  }

  // ---------- ORDERS ----------

  async getOrders(): Promise<Order[]> {
    const res = await fetch(`${API_BASE}/orders/`);
    if (!res.ok) throw new Error("Failed to fetch orders");

    const data = await res.json();
    return Array.isArray(data)
      ? data.map(this.fromBackendOrder)
      : [];
  }

  async createOrder(order: any): Promise<Order> {
    const payload = {
      order_id: order.order_id || `ORD-${Date.now()}`,
      full_name: order.fullName,
      email: order.email,
      address: order.address,
      city: order.city,
      phone: order.phone,
      total_price: order.totalPrice,
      items_json: order.items
    };
    console.log("🚀 Sending order payload →", payload);

    const res = await fetch(`${API_BASE}/orders/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.json();
      console.error("Create order error:", err);
      throw new Error("Create order failed");
    }

    return this.fromBackendOrder(await res.json());
  }
}

export const api = new ApiService();
