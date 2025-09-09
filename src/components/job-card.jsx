/* eslint-disable react/prop-types */
import { Heart, MapPinIcon, Trash2Icon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Link } from "react-router-dom";
import { useState } from "react";

const JobCard = ({ job, savedInit = false, onJobAction = () => {}, isMyJob = false }) => {
  const [saved, setSaved] = useState(savedInit);

  const handleSaveJob = () => {
    setSaved(!saved);
    onJobAction();
  };

  const handleDeleteJob = () => {
    onJobAction();
  };

  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: "12px",
        padding: "14px",
        background: "#0f172a", // dark navy
        color: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        width: "300px", // ✅ smaller box
        minHeight: "250px",
        margin: "10px auto",
      }}
    >
      {/* Header */}
      <CardHeader
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          paddingBottom: "6px",
        }}
      >
        <CardTitle
  style={{
    fontSize: "18px",
    fontWeight: "700",
    flex: 1,
    marginRight: "8px",
     color: "#FFFFFF", // ✅ white for all job titles
  }}
>
  {job.title}
</CardTitle>

{isMyJob && (
  <Trash2Icon
    size={18}
    style={{ color: "red", cursor: "pointer" }}
    onClick={handleDeleteJob}
  />
)}
</CardHeader>


      {/* Content */}
      <CardContent
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Company logo */}
          {job.company?.logo_url && (
            <img
              src={job.company.logo_url}
              alt={job.company.name}
              style={{
                height: "28px",
                width: "28px",
                objectFit: "contain",
                borderRadius: "4px",
              }}
            />
          )}

          {/* Location */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "#22d3ee", // highlight cyan
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            <MapPinIcon size={15} />
            <span>{job.location}</span>
          </div>
        </div>

        {/* Company name */}
        {job.company?.name && (
          <p style={{ fontSize: "13px", color: "#9ca3af", margin: 0 }}>
            {job.company.name}
          </p>
        )}

        {/* Description */}
        <p
          style={{
            fontSize: "14px",
            color: "#f1f5f9", // brighter
            lineHeight: "1.5",
          }}
        >
          {job.description?.length > 100
            ? job.description.substring(0, 100) + "..."
            : job.description}
        </p>
      </CardContent>

      {/* Footer */}
      <CardFooter
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "auto",
        }}
      >
        <Link to={`/job/${job.id}`} style={{ flex: 1 }}>
          <Button
            variant="secondary"
            style={{
              width: "100%",
              fontSize: "14px",
              padding: "8px 12px",
              background: "#2563eb", // blue button
              color: "#fff",
              borderRadius: "8px",
              fontWeight: "600",
            }}
          >
            More Details
          </Button>
        </Link>

        {!isMyJob && (
          <Button
            variant="outline"
            style={{
              width: "44px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "6px",
              border: "1px solid #475569",
              background: "#1e293b",
              borderRadius: "8px",
            }}
            onClick={handleSaveJob}
          >
            <Heart
              size={20}
              fill={saved ? "red" : "transparent"}
              stroke="red"
            />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default JobCard;
