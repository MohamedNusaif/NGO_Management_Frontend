import api from "./api";

// Create Distribution
export const createDistribution = async (
  data: any
) => {
  const response = await api.post(
    "/distributions",
    data
  );

  return response.data;
};

// Get All Distributions
export const getAllDistributions = async () => {
  const response = await api.get(
    "/distributions"
  );

  return response.data;
};

