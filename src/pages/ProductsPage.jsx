import { useEffect, useState } from "react";
import axios from "axios";

function LoadingState() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Orders Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-24 rounded-xl bg-gray-200 animate-pulse"
          ></div>
        ))}
      </div>

      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="h-16 rounded-lg bg-gray-100 animate-pulse mb-3"
        ></div>
      ))}
    </div>
  );
}

function ErrorState({ retry }) {
  return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-red-600 mb-3">
        Unable to load orders
      </h2>
      <p className="text-gray-500 mb-5">
        Orders service is temporarily unavailable.
      </p>

      <button
        onClick={retry}
        className="bg-black text-white px-5 py-2 rounded-lg"
      >
        Retry
      </button>
    </div>
  );
}

function EmptyState({ filter, clearFilter }) {
  return (
    <div className="text-center py-20">
      <div className="text-5xl mb-4">📭</div>

      {filter ? (
        <>
          <h2 className="text-xl font-bold mb-2">
            No orders match "{filter}"
          </h2>
          <p className="text-gray-500 mb-4">
            Try another search or clear filters.
          </p>

          <button
            onClick={clearFilter}
            className="bg-black text-white px-5 py-2 rounded-lg"
          >
            Clear Filters
          </button>
        </>
      ) : (
        <>
          <h2 className="text-xl font-bold mb-2">
            No orders available today
          </h2>
          <p className="text-gray-500">
            You're all caught up!
          </p>
        </>
      )}
    </div>
  );
}

function SuccessState({ orders, filter, setFilter }) {
  const totalValue = orders.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Orders Dashboard</h1>

      <input
        type="text"
        placeholder="Search customer / order..."
        className="w-full border rounded-lg px-4 py-2 mb-6"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {/* Summary */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 p-5 rounded-xl">
          <p className="text-sm text-gray-500">Total Orders</p>
          <p className="text-2xl font-bold">{orders.length}</p>
        </div>

        <div className="bg-green-50 p-5 rounded-xl">
          <p className="text-sm text-gray-500">Total Value</p>
          <p className="text-2xl font-bold">${totalValue.toFixed(2)}</p>
        </div>

        <div className="bg-yellow-50 p-5 rounded-xl">
          <p className="text-sm text-gray-500">Pending</p>
          <p className="text-2xl font-bold">{orders.length}</p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="space-y-3">
        {orders.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{item.title.slice(0, 40)}</p>
              <p className="text-sm text-gray-500">
                Customer: User #{item.id}
              </p>
              <p className="text-sm text-gray-500">
                Order ID: #{item.id}
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold">${item.price}</p>
              <p className="text-sm text-blue-600">Pending</p>
              <p className="text-xs text-red-500">Priority</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get("https://fakestoreapi.com/products");

      setTimeout(() => {
        setOrders(res.data);
        setLoading(false);
      }, 1200);
    } catch (err) {
      setError("failed");
      setLoading(false);
    }
  }

  const filteredOrders = orders.filter((item) =>
    item.title.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) return <LoadingState />;
  if (error) return <ErrorState retry={fetchOrders} />;
  if (filteredOrders.length === 0)
    return (
      <EmptyState
        filter={filter}
        clearFilter={() => setFilter("")}
      />
    );

  return (
    <SuccessState
      orders={filteredOrders}
      filter={filter}
      setFilter={setFilter}
    />
  );
}
