import supabaseClient from "../utils/supabase";

// Fetch all companies
export const getCompanies = async () => {
  const { data, error } = await supabaseClient.from("companies").select("*");

  if (error) {
    console.error("Error fetching companies:", error.message);
    return [];
  }

  return data;
};
