import { useUser } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { BarLoader } from "react-spinners";

const Onboarding = () => {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();
  const [roleSelected, setRoleSelected] = useState(false);

  const navigateUser = (currRole) => {
    navigate(currRole === "recruiter" ? "/post-job" : "/jobs");
  };

  const handleRoleSelection = async (role) => {
    setRoleSelected(true);
    await user
      .update({ unsafeMetadata: { role } })
      .then(() => navigateUser(role))
      .catch((err) => {
        console.error("Error updating role:", err);
        setRoleSelected(false);
      });
  };

  
  if (!isLoaded) {
    return <BarLoader style={{ marginBottom: '16px' }} width={"100%"} color="#36d7b7" />;
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center', // center the block vertically
        alignItems: 'center',
        minHeight: '100vh',
        gap: '40px', // space between title and buttons
        padding: '0 20px',
      }}
    >
      {/* Big Title */}
      <h1
        style={{
          color: 'white',
          fontSize: '100px',
          fontWeight: '900',
          textAlign: 'center',
        }}
      >
        I am a...
      </h1>

      {/* Buttons */}
      <div
        style={{
          display: 'flex',
          gap: '60px', // horizontal gap between buttons
          maxWidth: '900px',
        }}
      >
        <Button
          style={{
            flex: 1,
            fontSize: '42px',
            padding: '30px 0',
            borderRadius: '30px',
            backgroundColor: '#3b82f6',
            color: 'white',
            fontWeight: '700',
            boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s',
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onClick={() => handleRoleSelection("candidate")}
          disabled={roleSelected}
        >
          Candidate
        </Button>

        <Button
          style={{
            flex: 1,
            fontSize: '42px',
            padding: '30px 0',
            borderRadius: '30px',
            backgroundColor: '#ef4444',
            color: 'white',
            fontWeight: '700',
            boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s',
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onClick={() => handleRoleSelection("recruiter")}
          disabled={roleSelected}
        >
          Recruiter
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;
