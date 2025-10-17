import { createContext, useEffect, useState } from "react";
import { dummyCourses } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();
  const { user } = useUser();

  const [allCourses, setAllCourses] = useState([]);
  const [isEducator, setIsEducator] = useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [userData, setUserData] = useState(null);

  // ✅ Example function
  const fetchAllCourses = async () => {
    try {
      const response = await axios.get("/api/courses"); // adjust endpoint
      const courses = response.data;

      const calculateRating = (course) => {
        if (!course.courseRatings || course.courseRatings.length === 0) return 0;
        const total = course.courseRatings.reduce(
          (sum, r) => sum + r.rating,
          0
        );
        return Math.floor(total / course.courseRatings.length);
      };

      const updatedCourses = courses.map((course) => ({
        ...course,
        rating: calculateRating(course),
      }));

      setAllCourses(updatedCourses);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  // ✅ Define value to pass through context
  const value = {
    currency,
    navigate,
    user,
    allCourses,
    setAllCourses,
    isEducator,
    setIsEducator,
    enrolledCourses,
    setEnrolledCourses,
    userData,
    setUserData,
    fetchAllCourses,
    humanizeDuration,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};
