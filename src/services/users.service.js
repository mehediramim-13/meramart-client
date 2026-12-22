import { apiFetch } from "@/lib/api";

export async function updateProfile(payload) {
  const { data } = await apiFetch("/users/profile", {
    method: "PATCH",
    body: payload,
  });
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
