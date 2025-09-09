import { getJobs } from "@/api/apiJobs";
import useFetch from "@/hooks/use-fetch";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { BarLoader } from "react-spinners";
import JobCard from "../components/job-card";
import { getCompanies } from "@/api/apiCompanies";
import { State } from "country-state-city";
import { Button } from "../components/ui/button";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const JobListing = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [company_id, setCompany_id] = useState("");

  const { isLoaded } = useUser();

  const {
    fn: fnJobs,
    data: jobs,
    loading: loadingJobs,
  } = useFetch(getJobs, {
    location,
    company_id,
    searchQuery,
  });

  const {
    fn: fnCompanies,
    data: companies,
  } = useFetch(getCompanies, {});

  useEffect(() => {
    if (isLoaded) fnCompanies();
  }, [isLoaded]);

  useEffect(() => {
    if (isLoaded) fnJobs();
  }, [isLoaded, location, company_id, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);

    const query = formData.get("search-query");
    if (query) setSearchQuery(query);
  };

  if (!isLoaded) {
    return (
      <BarLoader
        style={{ marginBottom: "16px" }}
        width={"100%"}
        color="#36d7b7"
      />
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      {/* ✅ Centered and Bold Heading */}
      <h1
        style={{
          textAlign: "center",
          fontWeight: "900",
          fontSize: "40px",
          marginTop: "-10px",
          marginBottom: "50px",
          fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
          color: "#ffffff",
        }}
      >
        Latest Jobs
      </h1>

      {/* ✅ Search Form with Inline CSS */}
      <form
        onSubmit={handleSearch}
        style={{
          height: "56px",
          display: "flex",
          flexDirection: "row",
          width: "100%",
          gap: "10px",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Search Jobs by Title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            height: "100%",
            flex: "1",
            padding: "0 16px",
            fontSize: "16px",
            border: "1px solid #d0d7de",
            borderRadius: "8px",
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            height: "100%",
            width: "120px",
            backgroundColor: "#1e90ff", // light bluish button
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {/* ✅ Filters (Location + Company) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px", // small spacing
          marginBottom: "20px",
        }}
      >
        {/* ✅ Location Filter Dropdown */}
        <Select value={location} onValueChange={(value) => setLocation(value)}>
          <SelectTrigger
            style={{
              backgroundColor: "#334155",
              color: "white",
              padding: "12px 16px",
              borderRadius: "8px",
              border: "none",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              width: "300px", // standard size
            }}
          >
            <SelectValue placeholder="Filter By Location" />
          </SelectTrigger>
          <SelectContent
            style={{
              backgroundColor: "#1e3a8a",
              color: "white",
              borderRadius: "8px",
              maxHeight: "300px", // scrollable
              overflowY: "auto",
            }}
          >
            <SelectGroup>
              {State.getStatesOfCountry("IN").map(({ name }) => (
                <SelectItem
                  key={name}
                  value={name}
                  style={{
                    padding: "10px 14px",
                    cursor: "pointer",
                    fontSize: "15px",
                  }}
                >
                  {name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {/* ✅ Company Filter Dropdown (same style as Location) */}
        <Select value={company_id} onValueChange={(value) => setCompany_id(value)}>
          <SelectTrigger
            style={{
              backgroundColor: "#334155", // matched
              color: "white",
              padding: "12px 16px",
              borderRadius: "8px",
              border: "none",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              width: "300px", // standard size
            }}
          >
            <SelectValue placeholder="Filter By Company" />
          </SelectTrigger>
          <SelectContent
            style={{
              backgroundColor: "#1e3a8a",
              color: "white",
              borderRadius: "8px",
              maxHeight: "300px", // scrollable
              overflowY: "auto",
            }}
          >
            <SelectGroup>
              {companies?.map(({ name, id }) => (
                <SelectItem
                  key={id}
                  value={id}
                  style={{
                    padding: "10px 14px",
                    cursor: "pointer",
                    fontSize: "15px",
                  }}
                  className="company-option"
                >
                  {name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <button
  onClick={() => {
    setLocation("");
    setCompany_id("");
    setSearchQuery("");
  }}
  style={{
    padding: "6px 12px",
    fontSize: "14px",
    borderRadius: "20px", // rounded pill shape
    border: "none",
    backgroundColor: "#3B82F6", // professional blue
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
    marginLeft: "10px",
    transition: "background 0.2s ease-in-out",
  }}
  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#3B82F6")}
>
  🔄 Clear Filter
</button>

      </div>

      {/* ✅ Job Results */}
      {loadingJobs && (
        <BarLoader
          style={{ marginTop: "16px" }}
          width={"100%"}
          color="#36d7b7"
        />
      )}

      {loadingJobs === false && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          {jobs?.length ? (
            jobs.map((job) => {
              return (
                <JobCard
                  key={job.id}
                  job={job}
                  savedInit={job?.saved?.length > 0}
                />
              );
            })
          ) : (
            <div style={{ color: "white", textAlign: "center" }}>
              No Jobs Found 😢
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default JobListing;
