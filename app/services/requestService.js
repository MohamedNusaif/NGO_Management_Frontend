import api from "./api";

export const createRequest = async (
  requestData
) => {
  const response = await api.post(
    "/requests",
    requestData
  );

  return response.data;
};

export const getRequests = async () => {
  const response = await api.get(
    "/requests"
  );

  return response.data;
};

export const getApprovedRequests =
  async () => {
    const response = await api.get(
      "/requests/approved"
    );

    return response.data;
  };