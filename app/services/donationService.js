import api from "./api";

export const createDonation = async (
  donationData
) => {
  const response = await api.post(
    "/donations",
    donationData
  );

  return response.data;
};

export const getDonations = async () => {
  const response = await api.get(
    "/donations"
  );

  return response.data;
};

export const approveDonation = async (
  id
) => {
  const response = await api.put(
    `/donations/${id}/approve`
  );

  return response.data;
};

export const getApprovedDonations =
  async () => {
    const response = await api.get(
      "/donations/approved"
    );

    return response.data;
  };