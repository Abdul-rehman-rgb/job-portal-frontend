import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Rawalpindi",
      "Multan",
      "Faisalabad",
      "Peshawar",
      "Quetta",
      "Hyderabad",
      "Sialkot",
      "Remote",
    ],
  },
  {
    filterType: "Technology",
    array: [
      "Mern",
      "React",
      "Data Scientist",
      "Fullstack",
      "Node",
      "Python",
      "Java",
      "Frontend",
      "Backend",
      "Mobile",
      "Desktop",
    ],
  },
  {
    filterType: "Experience",
    array: ["0-3 years", "3-5 years", "5-7 years", "7+ years"],
  },
  {
    filterType: "Salary",
    array: ["0-50k", "50k-100k", "100k-200k", "200k+"],
  },
];

const Filter = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();

  const handleChange = (value) => {
    setSelectedValue(value);
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-6 max-w-sm w-full mx-auto">
      <h1 className="text-2xl font-bold text-gray-800">Filter Jobs</h1>
      <hr className="border-gray-200" />

      <RadioGroup value={selectedValue} onValueChange={handleChange} className="space-y-4">
        {filterData.map((data, index) => (
          <div key={index} className="space-y-2">
            <h2 className="text-lg font-semibold text-gray-700">{data.filterType}</h2>
            <div className="flex flex-col gap-2">
              {data.array.map((item, indx) => {
                const itemId = `Id${index}-${indx}`;
                return (
                  <div
                    key={itemId}
                    className="flex items-center space-x-2 px-2 py-1 rounded hover:bg-gray-100 cursor-pointer"
                  >
                    <RadioGroupItem value={item} id={itemId} className="w-4 h-4 border-gray-300" />
                    <label htmlFor={itemId} className="text-gray-700 text-sm cursor-pointer">
                      {item}
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default Filter;