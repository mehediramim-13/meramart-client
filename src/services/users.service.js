import { apiFetch } from "@/lib/api";

export async function getProfile() {
  const { data } = await apiFetch("/users/profile");
  return data;
}

export async function updateProfile({ name, phone, address, image }) {
  const { data } = await apiFetch("/users/profile", {
    method: "PATCH",
    body: { name, phone, address, image },
  });
  return data;
}

export async function getCustomerOverview() {
  const { data } = await apiFetch("/users/overview");
  return data;
}

export async function uploadImage(file, folder = "products") {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("folder", folder);
  const { data } = await apiFetch("/uploads/image", {
    method: "POST",
    body: formData,
  });
  return data;
}
