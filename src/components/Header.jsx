import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  useUser,
  SignedOut,
  SignedIn,
  UserButton,
  SignIn,
} from "@clerk/clerk-react";
import { Button } from "./ui/button";
import { PenBox, BriefcaseBusiness, Heart } from "lucide-react";

const Header = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [search, setSearch] = useSearchParams();
  const { user } = useUser();

  useEffect(() => {
    if (search.get("sign-in")) {
      setShowSignIn(true);
    }
  }, [search]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      setShowSignIn(false);
      setSearch({});
    }
  };

  return (
    <header
      style={{
        width: "100%",
        backgroundColor: "transparent", // Removed white background
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 1.5rem",
        }}
      >
        {/* Logo */}
        <Link to="/">
            <img
              src="/logo.png"
              alt="Hirrd Logo"
              style={{
                height: "3rem",
                maxWidth: "130px",
                objectFit: "contain",
                filter: "invert(100%)", // makes logo appear white
              }}
            />
          </Link>

        {/* Buttons / User Menu */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          {/* Login Button */}
          <SignedOut>
            <Button
              onClick={() => setShowSignIn(true)}
              style={{
                padding: "0.5rem 1.5rem",
                fontWeight: "600",
                fontSize: "1rem",
                borderRadius: "0.5rem",
                border: "1px solid #000",
                backgroundColor: "#000", // dark background for visibility
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Login
            </Button>
          </SignedOut>

          {/* Signed-In Section */}
          <SignedIn>
             {user?.unsafeMetadata?.role === "recruiter" && (
              <Link to="/post-job">
                <Button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.5rem 1.5rem",
                    fontWeight: "600",
                    fontSize: "1rem",
                    borderRadius: "0.5rem",
                    backgroundColor: "#1e40af", // colored Post a Job button (blue)
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  <PenBox size={20} />
                  Post a Job
                </Button>
              </Link>
            )}

            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            >
              <UserButton.MenuItems>
                <UserButton.Link
                  label="My Jobs"
                  labelIcon={<BriefcaseBusiness size={15} />}
                  href="/my-jobs"
                />
                <UserButton.Link
                  label="Saved Jobs"
                  labelIcon={<Heart size={15} />}
                  href="/saved-jobs"
                />
                <UserButton.Action label="manageAccount" />
              </UserButton.MenuItems>
            </UserButton>
          </SignedIn>
        </div>
      </nav>

      {/* SignIn Overlay */}
      {showSignIn && (
        <div
          onClick={handleOverlayClick}
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <SignIn
            signUpForceRedirectUrl="/onboarding"
            fallbackRedirectUrl="/onboarding"
          />
        </div>
      )}
    </header>
  );
};

export default Header;
