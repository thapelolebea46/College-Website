import { useParams } from "react-router-dom";

const FacultyDetails = () => {
  const { slug } = useParams();

  // In real app, you could fetch faculty details by slug
  return (
    <div style={{ padding: "80px 20px", maxWidth: "800px", margin: "auto" }}>
      <h1>{slug.replace(/-/g, " ")}</h1>
      <p>
        Detailed information about this faculty will go here. You can include
        courses, curriculum, lecturers, and application instructions.
      </p>
    </div>
  );
};

export default FacultyDetails;
