import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CardLastActivity() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/activity-user")
      .then((response) => {
        console.log(response.data); 
        setActivities(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);
  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="ml-2 mt-3 mr-2">
      <div className="font-bold text-sm mb-5">Last Activity</div>
      <div className="space-y-2">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-center space-x-1">
            <img
              src={activity.icon}
              alt="Activity Icon"
              className="w-12 h-12 rounded-full object-cover mr-3"
            />
            <div className="flex-1">
              <h3 className="text-bold">{activity.course_title}</h3>
              <p className="text-gray-500 text-sm">{activity.description}</p>
              <span className="text-gray-400 text-sm">{activity.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
