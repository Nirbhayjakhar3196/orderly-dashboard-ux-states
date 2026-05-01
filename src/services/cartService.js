import { apiFetch } from "./api";

export const getUserCart = async (userId) => {
  return apiFetch(`/carts/user/${userId}`);
};

export const getProduct = async (id) => {
  return apiFetch(`/products/${id}`);
};

export const deleteCart = async (cartId, token) => {
  return apiFetch(`/carts/${cartId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};