// ✅ Import once only
import supabase from "@/utils/supabase";

// ✅ Fetch Jobs
export async function getJobs(options = {}) {
  let query = supabase.from("jobs").select(`
    id,
    title,
    description,
    location,
    requirements,
    isOpen,
    company:companies (
      id,
      name,
      created_at,
      logo_url
    )
  `);

  if (options.location) {
    query = query.eq("location", options.location);
  }

  if (options.company_id) {
    query = query.eq("company_id", options.company_id);
  }

  if (options.searchQuery) {
    query = query.ilike("title", `%${options.searchQuery}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error("❌ Error fetching jobs:", error.message);
    return [];
  }

  return data;
}

// ✅ Fetch Saved Jobs
export async function getSavedJobs() {
  const { data, error } = await supabase
    .from("saved_jobs")
    .select(`
      *,
      job: jobs (
        *,
        company: companies (
          name,
          logo_url
        )
      )
    `);

  if (error) {
    console.error("❌ Error fetching Saved Jobs:", error.message);
    return [];
  }

  return data || [];
}
export async function getSingleJob(job_id) {
  const { data, error } = await supabase
    .from("jobs")
    .select(`
      *,
      company: companies (
        name,
        logo_url
      ),
      applications: applications (*)
    `)
    .eq("id", job_id)
    .single();

  if (error) {
    console.error("❌ Error fetching Job (Hirrd):", error.message);
    return null;
  }

  return data;
}